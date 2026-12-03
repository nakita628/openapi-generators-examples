import { t } from 'elysia'

export const LinkSchema = t.Object({ href: t.String({ description: 'The link URL.' }) })

export const SelfLinkSchema = LinkSchema

export const OnBoardingUrlLinkSchema = LinkSchema

export const DynamicIpnLinkSchema = LinkSchema

export const StaticIpnLinkSchema = LinkSchema

export const AcquirerNameSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The acquirer name.', default: undefined },
)

export const ServerTimestampSchema = t.Date({
  description: 'Read-only timestamp, automatically assigned on back-end.',
  readOnly: true,
})

export const DigitalWalletsSchema = t.Object(
  {
    applePay: t.Optional(
      t.Object(
        {
          isEnabled: t.Boolean({
            description: 'Set true if Apple Pay is enabled.',
            default: false,
          }),
        },
        { description: 'The Apple Pay digital wallet configuration. Skip if not using Apple Pay.' },
      ),
    ),
    googlePay: t.Optional(
      t.Object(
        {
          isEnabled: t.Boolean({
            description: 'Set true if Google Pay is enabled.',
            default: false,
          }),
          merchantName: t.Optional(
            t.String({
              example: 'Test Merchant',
              description: 'The merchant name in Google Pay. Leave blank if using FramePay.',
            }),
          ),
          merchantOrigin: t.Optional(
            t.String({
              example: 'www.example.com',
              description:
                'The merchant origin in Google Pay. The fully qualified domain name. Leave blank if using FramePay.',
            }),
          ),
        },
        {
          description:
            'The Google Pay™ digital wallet configuration. Skip if not using Google Pay™.',
        },
      ),
    ),
  },
  { title: 'Digital Wallets', description: 'Configure which digital wallets are enabled.' },
)

export const GatewayNameSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The payment gateway name.', default: undefined },
)

export const ResourceIdSchema = t.String({
  maxLength: 50,
  example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
  description: 'The resource ID. Defaults to UUID v4.',
})

export const PaymentMethodSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The payment method.', default: undefined },
)

export const PaymentCardBrandSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Payment Card brand.', default: undefined },
)

export const GatewayAccountSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(
      t.Union([SelfLinkSchema, OnBoardingUrlLinkSchema, DynamicIpnLinkSchema, StaticIpnLinkSchema]),
      { minItems: 1, description: 'The links related to resource.', readOnly: true },
    ),
  ),
  acceptedCurrencies: t.Array(t.String(), {
    description: 'Accepted currencies (array of the currency three letter codes).',
  }),
  acquirerName: t.Optional(AcquirerNameSchema),
  additionalFilters: t.Optional(
    t.String({
      example: 'amount:1..100;bin:411111,444433',
      description:
        "The additional filters are used to determine whether the gateway account can be selected for the transaction to be processed.\nFor example, the filter may put a maximum amount value. If the transaction is above that amount, this gateway account wouldn't be used.\nThis follows our standard filter format.\n",
    }),
  ),
  approvalWindowTtl: t.Optional(
    t.Integer({
      minimum: 300,
      maximum: 16777215,
      description:
        'The time window (in seconds) allotted for approving an offsite transaction before it is automatically `abandoned`.',
      default: 3600,
    }),
  ),
  cityField: t.Optional(
    t.String({
      description: "The gateway account's city field (also known as line 2 descriptor).",
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  dccForceCurrency: t.Optional(
    t.String({
      description:
        'Force dynamic currency conversion to the specified currency on each sale.\nLeave it empty to disable force DCC.\n',
    }),
  ),
  dccMarkup: t.Optional(
    t.Integer({
      minimum: -10000,
      maximum: 10000,
      description: 'Dynamic currency conversion markup in basis points.',
    }),
  ),
  descriptor: t.Optional(t.String({ description: "The gateway account's descriptor." })),
  digitalWallets: t.Optional(DigitalWalletsSchema),
  dynamicDescriptor: t.Optional(
    t.Boolean({
      description: 'True, if Gateway Account allows dynamic descriptor.',
      default: false,
    }),
  ),
  excludedDccQuoteCurrencies: t.Optional(
    t.Array(t.String(), { description: 'Excluded Dynamic Currency Conversion Quote Currencies.' }),
  ),
  gatewayName: GatewayNameSchema,
  id: t.ReadonlyOptional(ResourceIdSchema),
  isDown: t.ReadonlyOptional(
    t.Boolean({ description: 'True if gateway is currently in downtime period.', readOnly: true }),
  ),
  merchantCategoryCode: t.Optional(
    t.String({
      pattern: '^[0-9]{4}$',
      description: "The gateway account's merchant category code.",
      default: '0000',
    }),
  ),
  method: PaymentMethodSchema,
  monthlyLimit: t.Optional(
    t.Number({ format: 'double', minimum: 0, description: 'Monthly Limit.' }),
  ),
  organizationId: t.ReadonlyOptional(ResourceIdSchema),
  paymentCardSchemes: t.Optional(
    t.Array(PaymentCardBrandSchema, { description: 'Accepted payment card brands.' }),
  ),
  reconciliationWindowEnabled: t.Optional(
    t.Boolean({
      description:
        'If a transaction is not reconciled within the `reconciliationWindowTtl` time, then the transaction is marked as `abandoned`.',
      default: false,
    }),
  ),
  reconciliationWindowTtl: t.Optional(
    t.Integer({
      minimum: 300,
      maximum: 16777215,
      description:
        'The time window (in seconds) allotted for a reconciliation to occur. If it is not reconciled in that time, then the transaction is marked as `abandoned`.',
    }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(['active', 'inactive', 'pending', 'closed'], {
      description: "The gateway account's status.",
      readOnly: true,
      default: undefined,
    }),
  ),
  sticky: t.Optional(
    t.Boolean({
      description:
        'Customer\'s payment instrument will "stick" to the gateway account for future transactions when enabled.',
      default: true,
    }),
  ),
  threeDSecure: t.Optional(
    t.Boolean({ description: 'True, if Gateway Account allows 3DSecure.', default: false }),
  ),
  timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: 10,
        maximum: 120,
        description: 'Gateway Account request timeout in seconds.',
      }),
      t.Null(),
    ]),
  ),
  token: t.ReadonlyOptional(
    t.String({
      example: 'TwiX3f92k4AiBE27BzTbQ38hHjicBz_w',
      description: 'Gateway Account token.',
      readOnly: true,
    }),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const ThreeDSecureServerNameSchema = t.UnionEnum(
  [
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
  ],
  { description: 'The Merchant plug-in Name.', default: undefined },
)

export const A1Gateway3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'A1Gateway 3DS Servers.' },
)

export const A1GatewaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accountId: t.String({ description: 'A1Gateway account ID.' }),
          password: t.String({ description: 'A1Gateway password.' }),
        },
        { description: 'A1Gateway credentials object.' },
      ),
      threeDSecureServer: t.Optional(A1Gateway3dsServersSchema),
    }),
  ],
  { description: 'A1Gateway config.' },
)

export const AMLSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource, including links provided by the list.',
      readOnly: true,
    }),
  ),
  address: t.ReadonlyOptional(
    t.Array(
      t.Object({
        address: t.ReadonlyOptional(
          t.Union([t.String({ description: 'Street Address Line 1.', readOnly: true }), t.Null()]),
        ),
        address2: t.ReadonlyOptional(
          t.Union([t.String({ description: 'Street Address Line 2.', readOnly: true }), t.Null()]),
        ),
        birthplace: t.ReadonlyOptional(
          t.Boolean({
            description: 'This address is their birth place.',
            default: false,
            readOnly: true,
          }),
        ),
        city: t.ReadonlyOptional(
          t.Union([t.String({ description: 'City.', readOnly: true }), t.Null()]),
        ),
        country: t.ReadonlyOptional(
          t.Union([t.String({ description: 'Country.', readOnly: true }), t.Null()]),
        ),
        region: t.ReadonlyOptional(
          t.Union([t.String({ description: 'State/Province/Region.', readOnly: true }), t.Null()]),
        ),
      }),
      { description: 'Addresses related to the identity.', readOnly: true },
    ),
  ),
  aliases: t.ReadonlyOptional(
    t.Array(
      t.Object({
        authenticity: t.ReadonlyOptional(
          t.UnionEnum(['strong', 'weak', 'unknown'], {
            description: 'The level of confidence in the alias.',
            readOnly: true,
            default: undefined,
          }),
        ),
        firstName: t.ReadonlyOptional(
          t.String({ description: 'First name of alias.', readOnly: true }),
        ),
        lastName: t.ReadonlyOptional(
          t.String({ description: 'Last name of alias.', readOnly: true }),
        ),
      }),
      { description: 'List of aliases, if any.', readOnly: true },
    ),
  ),
  comments: t.ReadonlyOptional(
    t.Union([
      t.String({ description: 'Extra information (the content varies per list).', readOnly: true }),
      t.Null(),
    ]),
  ),
  confidence: t.ReadonlyOptional(
    t.UnionEnum(['weak', 'medium', 'strong', 'very-strong'], {
      description: "The source list's confidence in information.",
      readOnly: true,
      default: undefined,
    }),
  ),
  dob: t.ReadonlyOptional(
    t.Array(
      t.Date({
        example: '1706-01-17T00:00:00.000Z',
        description: 'Date of birth.',
        readOnly: true,
      }),
      { description: 'One or more possible dates of birth.', readOnly: true },
    ),
  ),
  firstName: t.ReadonlyOptional(
    t.String({ example: 'Benjamin', description: 'First Name.', readOnly: true }),
  ),
  gender: t.ReadonlyOptional(
    t.Union([
      t.String({
        description: 'Gender of returned identity (if `type` is `individual`).',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  lastName: t.ReadonlyOptional(
    t.Union([
      t.String({
        example: 'Franklin',
        description: 'Last Name. `null` if it is a single-name entity.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  legalBasis: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'List of references to legal documents if they exist.',
      readOnly: true,
    }),
  ),
  nationality: t.ReadonlyOptional(
    t.String({ description: 'The nationality of the identity.', readOnly: true }),
  ),
  passport: t.ReadonlyOptional(
    t.Array(
      t.Object({
        number: t.ReadonlyOptional(t.String({ description: 'Passport number.', readOnly: true })),
        registrationDate: t.ReadonlyOptional(
          t.Date({ description: 'Passport registration date.', readOnly: true }),
        ),
      }),
      { description: 'Passport information.', readOnly: true },
    ),
  ),
  regime: t.ReadonlyOptional(
    t.Union([
      t.String({ example: 'United States Government', description: 'Regime.', readOnly: true }),
      t.Null(),
    ]),
  ),
  source: t.ReadonlyOptional(
    t.String({ description: 'Which list this came from.', readOnly: true }),
  ),
  sourceType: t.ReadonlyOptional(
    t.UnionEnum(['pep', 'sanctions', 'adverse-media'], {
      description: 'The list type.',
      readOnly: true,
      default: undefined,
    }),
  ),
  title: t.ReadonlyOptional(
    t.Union([
      t.Array(t.String(), {
        example: [
          'Postmaster General',
          'Ambassador to France',
          'Ambassador to Sweden',
          'Supreme Executive Council of Commonwealth of Pennsylvania',
        ],
        description: 'The title of their position.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  type: t.ReadonlyOptional(
    t.UnionEnum(['individual', 'entity'], {
      description: 'The record type.',
      readOnly: true,
      default: undefined,
    }),
  ),
})

export const AchPlaidFeatureSchema = t.Object(
  {
    expirationTime: t.Optional(t.Date({ description: 'The expiration time of a `linkToken`.' })),
    linkToken: t.Optional(
      t.String({ description: 'The Plaid `linkToken` for frontend integrations.' }),
    ),
    name: t.Optional(t.Literal('Plaid', { description: 'The feature name.' })),
  },
  { title: 'Plaid' },
)

export const AclPermissionsSchema = t.Array(t.String(), {
  example: [
    'PostFile',
    'StorefrontGetAccount',
    'StorefrontGetWebsite',
    'StorefrontGetKycDocumentCollection',
    'StorefrontGetKycDocument',
    'StorefrontPostKycDocument',
  ],
})

export const ApiKeyScopeSchema = t.Object(
  {
    customFieldName: t.Optional(
      t.Array(t.String({ pattern: '^[\\w-]+$', maxLength: 60 }), {
        description: 'The array of custom field names.',
      }),
    ),
    organizationId: t.Optional(
      t.Array(ResourceIdSchema, { description: 'The array of account identifier strings.' }),
    ),
    planId: t.Optional(
      t.Array(ResourceIdSchema, { description: 'The array of plan identifier strings.' }),
    ),
    productId: t.Optional(
      t.Array(ResourceIdSchema, { description: 'The array of product identifier strings.' }),
    ),
  },
  { example: { organizationId: ['organizationId-id-1'] } },
)

export const AclSchema = t.Array(
  t.Object({ permissions: AclPermissionsSchema, scope: ApiKeyScopeSchema }),
)

export const AddressMatchesSchema = t.Object({
  city: t.Optional(
    t.String({
      example: 'London',
      description: 'The customer city if it was matched, null otherwise.',
    }),
  ),
  date: t.Optional(
    t.Date({
      example: '2021-01-01T00:00:00.000Z',
      description: 'The date on the document proving the document is recent.',
    }),
  ),
  firstName: t.Optional(
    t.String({
      example: 'John',
      description: 'The customer first name if it was matched, null otherwise.',
    }),
  ),
  lastName: t.Optional(
    t.String({
      example: 'Doe',
      description: 'The customer last name if it was matched, null otherwise.',
    }),
  ),
  line1: t.Optional(
    t.String({
      example: '36 Craven St',
      description: 'The customer address if it was matched, null otherwise.',
    }),
  ),
  phone: t.Optional(
    t.String({
      example: '(123) 456-7890',
      description: 'The phone of the company or agency that sent the document.',
    }),
  ),
  postalCode: t.Optional(
    t.String({
      example: 'WC2N 5NF',
      description: 'The customer postal code if it was matched, null otherwise.',
    }),
  ),
  region: t.Optional(
    t.String({
      example: 'London',
      description: 'The customer region if it was matched, null otherwise.',
    }),
  ),
  uniqueWords: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 175,
      description: 'The number of unique words in the document.',
    }),
  ),
  uniqueWordsResult: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Flag that indicates if the unique words passed the threshold.',
      readOnly: true,
    }),
  ),
  wordCount: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 350,
      description: 'The number of words in the document.',
    }),
  ),
  wordCountResult: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description: 'Flag that indicates if the word count passed the threshold.',
      readOnly: true,
    }),
  ),
})

export const AdyenSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'Adyen api key.' }),
          merchantAccount: t.String({ description: 'Adyen merchant account.' }),
        },
        { description: 'Adyen credentials object.' },
      ),
      settings: t.Object(
        { url: t.String({ description: 'Adyen post URL.' }) },
        { description: 'Adyen settings object.' },
      ),
    }),
  ],
  { description: 'Adyen config.' },
)

export const AirpaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'Airpay api key.' }),
          merchantId: t.String({ description: 'Airpay merchant ID.' }),
          password: t.String({ description: 'Airpay password.' }),
          username: t.String({ description: 'Airpay username.' }),
        },
        { description: 'Airpay credentials object.' },
      ),
    }),
  ],
  { description: 'Airpay config.' },
)

export const AlternativePaymentInstrumentSchema = t.Object(
  { method: PaymentMethodSchema, paymentInstrumentId: t.Optional(t.Unknown()) },
  { title: 'Alternative instrument', description: 'Alternative payment method instrument.' },
)

export const CustomerLinkSchema = LinkSchema

export const LeadSourceDataSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(t.Union([SelfLinkSchema, CustomerLinkSchema]), {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  affiliate: t.Optional(t.String({ description: 'Lead source affiliate (eg 123, Bob Smith).' })),
  campaign: t.Optional(t.String({ description: 'Lead source campaign (eg go-big-123).' })),
  clickId: t.Optional(
    t.String({ description: 'Lead source click id (may come from an ad server).' }),
  ),
  content: t.Optional(t.String({ description: 'Lead source content (eg smiley faces).' })),
  createdTime: t.Optional(ServerTimestampSchema),
  medium: t.Optional(t.String({ description: 'Lead source medium (eg search, display).' })),
  path: t.Optional(
    t.String({ description: 'Lead source path url (eg www.example.com/some/landing/path).' }),
  ),
  referrer: t.Optional(
    t.String({
      description:
        'Lead source [`referer` url](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer) as determined (eg www.example.com/some/landing/path).',
    }),
  ),
  salesAgent: t.Optional(t.String({ description: 'Lead source sales agent (eg James Bond).' })),
  source: t.Optional(t.String({ description: 'Lead source origin (eg google, yahoo).' })),
  subAffiliate: t.Optional(
    t.String({
      description:
        'Lead source sub-affiliate also called a sub-id or click id in some circles (eg 123456).',
    }),
  ),
  term: t.Optional(t.String({ description: 'Lead source term (eg salt shakers).' })),
})

export const LeadSourceSchema = t.Intersect([
  LeadSourceDataSchema,
  t.Object({ original: t.ReadonlyOptional(LeadSourceDataSchema) }),
])

export const LeadSourceEmbedSchema = t.Object(
  { leadSource: t.Optional(LeadSourceSchema) },
  { description: 'Lead Source object.', readOnly: true },
)

export const DefaultPaymentInstrumentLinkSchema = LinkSchema

export const LeadSourceLinkSchema = LinkSchema

export const WebsiteLinkSchema = LinkSchema

export const CurrencyCodeSchema = t.String({
  minLength: 3,
  maxLength: 3,
  example: 'USD',
  description: 'ISO 4217 alphabetic currency code.',
})

export const CustomerAverageValueSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({
        format: 'double',
        description: "Average approved payment amount in Merchant's reporting currency.",
      }),
    ),
    amountUsd: t.Optional(
      t.Number({ format: 'double', description: 'Average approved payment amount in USD.' }),
    ),
    currency: t.Optional(CurrencyCodeSchema),
  },
  { readOnly: true },
)

export const ResourceCustomFieldsSchema = t.Object(
  {},
  {
    example: { foo: 'bar' },
    description:
      'Custom Fields list as a map `{"custom field name": "custom field value", ...}`. The format must follow the saved format (see Custom Fields section for the formats).\n',
    default: {},
  },
)

export const VaultedInstrumentSchema = t.Object(
  { method: PaymentMethodSchema, paymentInstrumentId: ResourceIdSchema },
  { title: 'Vaulted instrument', description: 'Vaulted payment instrument.' },
)

export const CashInstrumentSchema = t.Object(
  {
    method: t.Literal('cash'),
    receivedBy: t.Optional(t.String({ description: "The receiver's name." })),
  },
  { title: 'Cash', description: 'Cash payment instrument object.' },
)

export const CheckInstrumentSchema = t.Object(
  {
    method: t.Literal('cash'),
    reference: t.Optional(t.String({ description: 'Reference data.' })),
  },
  { title: 'Check', description: 'Check payment instrument object.' },
)

export const PaymentInstrumentSchema = t.Union([
  VaultedInstrumentSchema,
  AlternativePaymentInstrumentSchema,
  CashInstrumentSchema,
  CheckInstrumentSchema,
])

export const CustomerLifetimeRevenueSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({
        format: 'double',
        description: "Revenue amount in Merchant's reporting currency.",
      }),
    ),
    amountUsd: t.Optional(t.Number({ format: 'double', description: 'Revenue amount in USD.' })),
    currency: t.Optional(CurrencyCodeSchema),
  },
  { readOnly: true },
)

export const ContactEmailsSchema = t.Array(
  t.Object({
    label: t.String({ maxLength: 45, example: 'main', description: 'The email label.' }),
    primary: t.Optional(t.Boolean({ example: true, description: 'True if email is primary.' })),
    value: t.String({
      format: 'email',
      maxLength: 255,
      example: 'rebilly@example.com',
      description: 'The email value.',
    }),
  }),
  { description: 'The list of emails.' },
)

export const ContactPhoneNumbersSchema = t.Array(
  t.Object({
    label: t.String({ maxLength: 45, example: 'main', description: 'The phone label.' }),
    primary: t.Optional(t.Boolean({ example: true, description: 'True if phone is primary.' })),
    value: t.String({ maxLength: 50, example: '512-710-1640', description: 'The phone value.' }),
  }),
  { description: 'The list of phone numbers.' },
)

export const ContactObjectSchema = t.Object({
  address: t.Optional(
    t.Union([
      t.String({
        pattern: "^[\\w\\s\\-\\/\\pL,.#;:()']+$",
        maxLength: 60,
        example: '36 Craven St',
        description: 'The contact street address.',
      }),
      t.Null(),
    ]),
  ),
  address2: t.Optional(
    t.Union([
      t.String({
        pattern: "^[\\w\\s\\-\\/\\pL,.#;:()']+$",
        maxLength: 60,
        description: 'The contact street address (second line).',
      }),
      t.Null(),
    ]),
  ),
  city: t.Optional(
    t.Union([
      t.String({
        pattern: "^[\\w\\s\\-\\pL,.']+$",
        maxLength: 45,
        example: 'London',
        description: 'The contact city.',
      }),
      t.Null(),
    ]),
  ),
  country: t.Optional(
    t.Union([
      t.String({
        pattern: '^[A-Z]{2}$',
        maxLength: 2,
        example: 'GB',
        description: 'The contact country ISO Alpha-2 code.',
      }),
      t.Null(),
    ]),
  ),
  emails: t.Optional(ContactEmailsSchema),
  firstName: t.Optional(
    t.Union([
      t.String({
        pattern: "^[\\w\\s\\-\\pL,.']+$",
        maxLength: 45,
        example: 'Benjamin',
        description: 'The contact first name.',
      }),
      t.Null(),
    ]),
  ),
  hash: t.ReadonlyOptional(
    t.String({
      maxLength: 40,
      example: '056ae6d97c788b9e98b049ebafd7b229bf852221',
      description:
        'A hash that can be used to compare multiple contacts for identical attribute values.',
      readOnly: true,
    }),
  ),
  lastName: t.Optional(
    t.Union([
      t.String({
        pattern: "^[\\w\\s\\-\\pL,.']+$",
        maxLength: 45,
        example: 'Franklin',
        description: 'The contact last name.',
      }),
      t.Null(),
    ]),
  ),
  organization: t.Optional(
    t.Union([
      t.String({
        pattern: "^[\\w\\s\\-\\pL,.']+$",
        maxLength: 255,
        example: { $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' },
        description: 'The contact organization.',
      }),
      t.Null(),
    ]),
  ),
  phoneNumbers: t.Optional(ContactPhoneNumbersSchema),
  postalCode: t.Optional(
    t.Union([
      t.String({
        pattern: '^[\\w\\s\\-]+$',
        maxLength: 10,
        example: 'WC2N 5NF',
        description: 'The contact postal code.',
      }),
      t.Null(),
    ]),
  ),
  region: t.Optional(
    t.Union([
      t.String({
        pattern: "^[\\w\\s\\-\\/\\pL,.#;:()']+$",
        maxLength: 45,
        example: 'London',
        description: 'The contact region (state).',
      }),
      t.Null(),
    ]),
  ),
})

export const TagSchema = t.Object(
  {
    _links: t.ReadonlyOptional(
      t.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: t.Optional(ServerTimestampSchema),
    id: t.ReadonlyOptional(ResourceIdSchema),
    name: t.String({
      pattern: '^[@~\\-\\.\\w\\s]+$',
      maxLength: 255,
      example: 'New',
      description: 'The tag is unique name, which is case-insensitive.',
    }),
    updatedTime: t.Optional(ServerTimestampSchema),
  },
  { description: 'Tag.' },
)

export const CustomerSchema = t.Object({
  _embedded: t.ReadonlyOptional(
    t.Array(LeadSourceEmbedSchema, {
      minItems: 1,
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    }),
  ),
  _links: t.ReadonlyOptional(
    t.Array(
      t.Union([
        SelfLinkSchema,
        DefaultPaymentInstrumentLinkSchema,
        LeadSourceLinkSchema,
        WebsiteLinkSchema,
      ]),
      { minItems: 3, description: 'The links related to resource.', readOnly: true },
    ),
  ),
  averageValue: t.Optional(CustomerAverageValueSchema),
  createdTime: t.Optional(ServerTimestampSchema),
  customFields: t.Optional(ResourceCustomFieldsSchema),
  defaultPaymentInstrument: t.Optional(PaymentInstrumentSchema),
  email: t.ReadonlyOptional(
    t.String({ format: 'email', description: "The customer's email.", readOnly: true }),
  ),
  firstName: t.ReadonlyOptional(
    t.String({ description: "The customer's first name.", readOnly: true }),
  ),
  id: t.ReadonlyOptional(ResourceIdSchema),
  invoiceCount: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
      readOnly: true,
    }),
  ),
  lastName: t.ReadonlyOptional(
    t.String({ description: "The customer's last name.", readOnly: true }),
  ),
  lastPaymentTime: t.Optional(ServerTimestampSchema),
  lifetimeRevenue: t.Optional(CustomerLifetimeRevenueSchema),
  paymentCount: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of approved payments for the customer.',
      readOnly: true,
    }),
  ),
  paymentToken: t.Optional(
    t.String({
      description:
        'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
      writeOnly: true,
    }),
  ),
  primaryAddress: t.Optional(ContactObjectSchema),
  revision: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      readOnly: true,
    }),
  ),
  tags: t.ReadonlyOptional(
    t.Array(TagSchema, { description: "A list of customer's tags.", readOnly: true }),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
  websiteId: t.Optional(ResourceIdSchema),
})

export const CustomerEmbedSchema = t.Object(
  { customer: t.Optional(CustomerSchema) },
  { description: 'Customer object.', readOnly: true },
)

export const AlternativePaymentMethodsSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const BrowserDataSchema = t.Object(
  {
    colorDepth: t.Integer({
      minimum: 1,
      maximum: 48,
      example: 24,
      description:
        "The browser's color depth in bits per pixel obtained using the `screen.colorDepth` property.",
    }),
    isJavaEnabled: t.Boolean({
      description:
        'Whether Java is enabled in a browser or not. Value is returned from the `navigator.javaEnabled` property.',
    }),
    language: t.String({
      maxLength: 8,
      example: 'en-US',
      description:
        "The browser's language settings returned from the `navigator.language` property.",
    }),
    screenHeight: t.Integer({
      minimum: 0,
      maximum: 65535,
      example: 1080,
      description: "The browser's screen height returned from the `screen.height` property.",
    }),
    screenWidth: t.Integer({
      minimum: 0,
      maximum: 65535,
      example: 1920,
      description: "The browser's screen width returned from the `screen.width` property.",
    }),
    timeZoneOffset: t.Integer({
      minimum: -1410,
      maximum: 1410,
      example: 300,
      description:
        "The browser's time zone offset in minutes from UTC.\nA positive offset indicates the local time is behind UTC, and negative is ahead.\nCan find it with `(new Date()).getTimezoneOffset()` property.\n",
    }),
  },
  { title: 'Browser data', description: 'Browser data used for 3DS and risk scoring.' },
)

export const HttpHeadersSchema = t.Record(t.String(), t.String(), {
  example: {
    Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    'Content-Type': 'application/json',
  },
  description: 'The HTTP headers.',
})

export const RiskMetadataSchema = t.Object(
  {
    accuracyRadius: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Accuracy radius for specified ipAddress (kilometers).',
        readOnly: true,
      }),
    ),
    browserData: t.Optional(BrowserDataSchema),
    city: t.ReadonlyOptional(
      t.String({
        example: 'New York',
        description: 'City for specified ipAddress.',
        readOnly: true,
      }),
    ),
    country: t.ReadonlyOptional(
      t.String({
        maxLength: 2,
        example: 'US',
        description: 'Country ISO Alpha-2 code for specified ipAddress.',
        readOnly: true,
      }),
    ),
    deviceVelocity: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of transactions for this device (based on fingerprint) in the last 24 hours.',
        readOnly: true,
      }),
    ),
    distance: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Distance between IP Address and Billing Address geolocation (kilometers).',
        readOnly: true,
      }),
    ),
    fingerprint: t.Optional(
      t.String({ maxLength: 50, example: 'pIUt3xbgX3l9g3YDiLbx', description: 'The fingerprint.' }),
    ),
    hasMismatchedBankCountry: t.ReadonlyOptional(
      t.Boolean({
        description: 'True if the bank country and geo-IP address are not the same.',
        readOnly: true,
      }),
    ),
    hasMismatchedBillingAddressCountry: t.ReadonlyOptional(
      t.Boolean({
        description: 'True if the billing address country and geo-IP address are not the same.',
        readOnly: true,
      }),
    ),
    hasMismatchedHolderName: t.ReadonlyOptional(
      t.Boolean({
        description:
          "True if the customer's name from billing address and from customer's primary address are not the same.",
        readOnly: true,
      }),
    ),
    hasMismatchedTimeZone: t.ReadonlyOptional(
      t.Boolean({
        description:
          'True if the browser time zone and IP address associated time zone are not the same.',
        readOnly: true,
      }),
    ),
    httpHeaders: t.Optional(HttpHeadersSchema),
    ipAddress: t.Optional(t.String({ example: '93.92.91.90', description: "The customer's IP." })),
    isHosting: t.ReadonlyOptional(
      t.Boolean({
        description: "True if customer's ip address is related to hosting.",
        readOnly: true,
      }),
    ),
    isProxy: t.ReadonlyOptional(
      t.Boolean({
        description: "True if customer's ip address is related to proxy.",
        readOnly: true,
      }),
    ),
    isTor: t.ReadonlyOptional(
      t.Boolean({
        description: "True if customer's ip address is related to TOR.",
        readOnly: true,
      }),
    ),
    isVpn: t.ReadonlyOptional(
      t.Boolean({
        description: "True if customer's ip address is related to VPN.",
        readOnly: true,
      }),
    ),
    isp: t.ReadonlyOptional(
      t.String({ description: 'Internet Service Provider name, if available.', readOnly: true }),
    ),
    latitude: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Latitude for specified ipAddress.',
        readOnly: true,
      }),
    ),
    longitude: t.ReadonlyOptional(
      t.Number({
        format: 'double',
        description: 'Longitude for specified ipAddress.',
        readOnly: true,
      }),
    ),
    paymentInstrumentVelocity: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of transactions for this payment instrument (based on fingerprint) in the last 24 hours.',
        readOnly: true,
      }),
    ),
    postalCode: t.ReadonlyOptional(
      t.String({
        maxLength: 10,
        description: 'Postal code for specified ipAddress.',
        readOnly: true,
      }),
    ),
    region: t.ReadonlyOptional(
      t.String({ example: 'NY', description: 'Region for specified ipAddress.', readOnly: true }),
    ),
    score: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Risk score computed per all the factors.',
        readOnly: true,
      }),
    ),
    timeZone: t.ReadonlyOptional(
      t.String({
        example: 'America/New_York',
        description: 'Time zone for specified ipAddress.',
        readOnly: true,
      }),
    ),
    vpnServiceName: t.ReadonlyOptional(
      t.String({ description: 'VPN service name, if available.', readOnly: true }),
    ),
  },
  { title: 'Risk metadata', description: 'Risk metadata used for 3DS and risk scoring.' },
)

export const AlternativePaymentInstrument2Schema = t.Object(
  {
    _embedded: t.ReadonlyOptional(
      t.Array(CustomerEmbedSchema, {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: t.ReadonlyOptional(
      t.Array(t.Union([SelfLinkSchema, CustomerLinkSchema]), {
        minItems: 1,
        description: 'Links related to the resource.',
        readOnly: true,
      }),
    ),
    billingAddress: t.Optional(ContactObjectSchema),
    createdTime: t.Optional(ServerTimestampSchema),
    customFields: t.Optional(ResourceCustomFieldsSchema),
    customerId: t.Optional(ResourceIdSchema),
    id: t.Optional(ResourceIdSchema),
    method: t.Optional(AlternativePaymentMethodsSchema),
    riskMetadata: t.Optional(RiskMetadataSchema),
    status: t.Optional(
      t.UnionEnum(['active', 'deactivated'], {
        description: 'The payment instrument status.',
        default: undefined,
      }),
    ),
    updatedTime: t.Optional(ServerTimestampSchema),
  },
  { title: 'Alternative instrument' },
)

export const CommonPaymentTokenSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  expirationTime: t.Optional(ServerTimestampSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  isUsed: t.ReadonlyOptional(
    t.Boolean({
      description: 'Whether the token was already used.',
      default: false,
      readOnly: true,
    }),
  ),
  leadSource: t.Optional(LeadSourceSchema),
  method: t.String(),
  riskMetadata: t.Optional(RiskMetadataSchema),
  updatedTime: t.Optional(ServerTimestampSchema),
  usageTime: t.Optional(ServerTimestampSchema),
})

export const AlternativePaymentTokenSchema = CommonPaymentTokenSchema

export const AmexVPCSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accessCode: t.String({ description: 'Access Code.' }),
          merchantId: t.String({ description: 'Merchant ID.' }),
          password: t.String({ description: 'Password (used for refund, void and capture).' }),
          user: t.String({ description: 'User (used for refund, void and capture).' }),
        },
        { description: 'AmexVPC credentials object.' },
      ),
      settings: t.Object(
        { url: t.String({ description: 'Virtual Payment Client URL.' }) },
        { description: 'AmexVPC settings object.' },
      ),
    }),
  ],
  { description: 'AmexVPC config.' },
)

export const AmountAdjustmentSchema = t.Object({
  method: t.UnionEnum(['none', 'partial', 'discount'], { default: undefined }),
})

export const AmountAdjustmentToleranceSchema = t.Integer({
  minimum: 0,
  maximum: 5,
  example: 5,
  description: 'Tolerance percentage for settled amount.',
})

export const ApcoPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          MerchantID: t.String({ description: 'ApcoPay merchant ID.' }),
          MerchantPassword: t.String({ description: 'ApcoPay merchant password.' }),
          profileID: t.String({ description: 'ApcoPay profile ID.' }),
          secretWord: t.String({ description: 'ApcoPay secret word.' }),
        },
        { description: 'ApcoPay credentials object.' },
      ),
      settings: t.Optional(
        t.Object({
          method: t.UnionEnum(
            ['AFTERPAY', 'IDEAL', 'CREDITCLICK', 'BANCONTACT', 'ONLINEUBERWEISEN'],
            { description: "ApcoPay's method.", default: undefined },
          ),
        }),
      ),
    }),
  ],
  { description: 'ApcoPay config.' },
)

export const DigitalWalletValidationSchema = t.Object({
  type: t.Literal('Apple Pay', { description: 'Type of the digital wallet to validate.' }),
})

export const ApplePayValidationSchema = t.Intersect(
  [
    DigitalWalletValidationSchema,
    t.Object({
      type: t.Optional(t.String()),
      validationRequest: t.Object(
        {
          displayName: t.Optional(
            t.String({
              example: 'My Store',
              description: 'A name of your store, suitable for display.',
            }),
          ),
          domainName: t.Optional(
            t.String({
              example: 'www.example.com',
              description:
                'The domain where the client code like FramePay is executed. Should be registered in the Apple Pay console by Rebilly before using.\n',
            }),
          ),
          validationURL: t.Optional(
            t.String({
              description: 'The URL provided by the Apple Pay SDK to perform the validation.',
            }),
          ),
        },
        { description: 'The validation request.', writeOnly: true },
      ),
      validationResponse: t.ReadonlyOptional(
        t.Object(
          {},
          {
            description: 'The validation response to use by the Apple Pay SDK to proceed.',
            readOnly: true,
          },
        ),
      ),
    }),
  ],
  { description: 'Apple Pay session validation.' },
)

export const ApprovalUrlLinkSchema = LinkSchema

export const AsiaPaymentGatewaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchantNumber: t.String({ description: 'AsiaPaymentGateway merchant number.' }),
          secretKey: t.String({ description: 'AsiaPaymentGateway secret key for hash.' }),
        },
        { description: 'AsiaPaymentGateway credentials object.' },
      ),
    }),
  ],
  { description: 'AsiaPaymentGateway config.' },
)

export const AstroPayCardSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          api_key: t.Optional(t.String({ description: 'One Touch Astropay API key.' })),
          secret_key: t.String({ description: 'AstroPay Card secret key.' }),
          x_login: t.String({ description: 'AstroPay Card login.' }),
          x_tran_key: t.String({ description: 'AstroPay Card transaction key.' }),
        },
        { description: 'AstroPay Card credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            oneTouchApi: t.Optional(
              t.Boolean({ description: 'Use One Touch Astropay API.', default: false }),
            ),
          },
          { description: 'AstroPay Card settings object.' },
        ),
      ),
    }),
  ],
  { description: 'AstroPay Card config.' },
)

export const FileDownloadLinkSchema = LinkSchema

export const SignedLinkLinkSchema = LinkSchema

export const PermalinkLinkSchema = LinkSchema

export const FileSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(
      t.Union([SelfLinkSchema, FileDownloadLinkSchema, SignedLinkLinkSchema, PermalinkLinkSchema]),
      { minItems: 3, description: 'The links related to resource.', readOnly: true },
    ),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  description: t.Optional(t.String({ description: 'The File description.' })),
  extension: t.Optional(t.String({ description: 'The File extension.' })),
  height: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Image height, applicable to images only.',
      readOnly: true,
    }),
  ),
  id: t.ReadonlyOptional(ResourceIdSchema),
  isPublic: t.Optional(
    t.Boolean({
      description:
        'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
    }),
  ),
  mime: t.ReadonlyOptional(
    t.UnionEnum(['image/png', 'image/jpeg', 'image/gif', 'application/pdf', 'audio/mpeg'], {
      description: 'The mime type.',
      readOnly: true,
      default: undefined,
    }),
  ),
  name: t.Optional(t.String({ description: 'Original File name.' })),
  sha1: t.ReadonlyOptional(t.String({ description: 'Hash sum of the file.', readOnly: true })),
  size: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The File size in bytes.',
      readOnly: true,
    }),
  ),
  tags: t.Optional(t.Array(t.String(), { description: 'The tags list.' })),
  updatedTime: t.Optional(ServerTimestampSchema),
  width: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Image width, applicable to images only.',
      readOnly: true,
    }),
  ),
})

export const FileEmbedSchema = t.Object(
  { file: t.Optional(FileSchema) },
  { description: 'File object.', readOnly: true },
)

export const FileLinkSchema = LinkSchema

export const AttachmentResourceLinkSchema = LinkSchema

export const AttachmentSchema = t.Object({
  _embedded: t.ReadonlyOptional(
    t.Array(FileEmbedSchema, {
      minItems: 1,
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    }),
  ),
  _links: t.ReadonlyOptional(
    t.Array(t.Union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema]), {
      minItems: 3,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  description: t.Optional(t.String({ description: 'The Attachment description.' })),
  fileId: t.String({ description: 'Linked File object id.' }),
  id: t.ReadonlyOptional(ResourceIdSchema),
  name: t.Optional(t.String({ description: 'The Original Attachment name.' })),
  relatedId: t.String({ description: 'Linked object Id.' }),
  relatedType: t.UnionEnum(
    [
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
    ],
    { description: 'Linked object type.', default: undefined },
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const ThreeDSecureResultSchema = t.Object(
  {
    authenticated: t.UnionEnum(['yes', 'no', 'not applicable', 'attempted'], {
      description: '3D Secure authentication response status.',
      default: undefined,
    }),
    enrolled: t.UnionEnum(['yes', 'no', 'invalid card/timeout', 'unavailable'], {
      description: 'Is the cardholder enrolled in 3D Secure.',
      default: undefined,
    }),
    flow: t.Optional(
      t.UnionEnum(['frictionless', 'challenge'], {
        description: '3D Secure 2 authentication flow.',
        default: undefined,
      }),
    ),
    isDowngraded: t.Boolean({
      description: 'If 3D Secure 2 was attempted but downgraded to 3D Secure 1.',
      default: false,
    }),
    liability: t.UnionEnum(['protected', 'not protected', 'protected (attempt)'], {
      default: undefined,
    }),
    version: t.Optional(
      t.UnionEnum(['1.0.2', '2.1.0', '2.2.0'], {
        description: '3D Secure version.',
        default: undefined,
      }),
    ),
  },
  { readOnly: true },
)

export const InstrumentReferenceSchema = t.Object({
  method: PaymentMethodSchema,
  paymentInstrumentId: t.Optional(ResourceIdSchema),
})

export const CommonTransactionSchema = t.Object({
  '3ds': t.Optional(ThreeDSecureResultSchema),
  amount: t.ReadonlyOptional(
    t.Number({ format: 'double', description: "The transaction's amount.", readOnly: true }),
  ),
  billingAddress: t.Optional(ContactObjectSchema),
  billingDescriptor: t.ReadonlyOptional(
    t.String({
      description:
        'The billing descriptor that appears on the periodic billing statement. Commonly\n12 or fewer characters for a credit card statement.\n',
      readOnly: true,
    }),
  ),
  childTransactions: t.ReadonlyOptional(
    t.Array(ResourceIdSchema, { description: 'The child transaction IDs.', readOnly: true }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  currency: t.ReadonlyOptional(CurrencyCodeSchema),
  customFields: t.Optional(ResourceCustomFieldsSchema),
  customerId: t.Optional(ResourceIdSchema),
  description: t.Optional(t.String({ maxLength: 255, description: 'The payment description.' })),
  gatewayName: t.ReadonlyOptional(GatewayNameSchema),
  has3ds: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  hasAmountAdjustment: t.ReadonlyOptional(
    t.Boolean({ description: 'True if transaction has amount adjustment.', readOnly: true }),
  ),
  id: t.ReadonlyOptional(ResourceIdSchema),
  invoiceIds: t.ReadonlyOptional(
    t.Array(ResourceIdSchema, {
      description: 'The invoice IDs related to transaction.',
      readOnly: true,
    }),
  ),
  isRebill: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
  isRetry: t.ReadonlyOptional(
    t.Boolean({ description: 'True if this transaction is retry.', readOnly: true }),
  ),
  parentTransactionId: t.ReadonlyOptional(ResourceIdSchema),
  paymentInstrument: t.Optional(InstrumentReferenceSchema),
  planIds: t.ReadonlyOptional(
    t.Array(ResourceIdSchema, {
      description: "The plan IDs related to transaction's order(s).",
      readOnly: true,
    }),
  ),
  processedTime: t.Optional(ServerTimestampSchema),
  purchaseAmount: t.ReadonlyOptional(
    t.Number({
      format: 'double',
      description:
        'The amount actually purchased which may have differed from the originally requested amount in case of an adjustment.',
      readOnly: true,
    }),
  ),
  purchaseCurrency: t.ReadonlyOptional(CurrencyCodeSchema),
  rebillNumber: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: "The transaction's rebill number.",
      readOnly: true,
    }),
  ),
  redirectUrl: t.Optional(
    t.String({
      format: 'uri',
      description:
        "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL.",
    }),
  ),
  requestAmount: t.ReadonlyOptional(
    t.Number({
      format: 'double',
      description:
        'The amount in the payment request. If adjusted, the purchase amount and billing amount may vary from it.',
      readOnly: true,
    }),
  ),
  requestCurrency: t.ReadonlyOptional(CurrencyCodeSchema),
  requestId: t.Optional(
    t.String({
      description:
        "The transaction's request ID.  This ID must be unique within a 24 hour period. Use this field to prevent duplicated transactions.",
    }),
  ),
  result: t.ReadonlyOptional(
    t.UnionEnum(['abandoned', 'approved', 'canceled', 'declined', 'unknown'], {
      description: 'Transaction result.',
      readOnly: true,
      default: undefined,
    }),
  ),
  retryNumber: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The position in the sequence of retries.',
      readOnly: true,
    }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Transaction status.', readOnly: true, default: undefined },
    ),
  ),
  subscriptionIds: t.ReadonlyOptional(
    t.Array(ResourceIdSchema, {
      description: "The orders IDs related to transaction's invoice(s).",
      readOnly: true,
    }),
  ),
  type: t.ReadonlyOptional(
    t.UnionEnum(
      ['3ds-authentication', 'authorize', 'capture', 'credit', 'refund', 'sale', 'void'],
      { description: 'Transaction type.', readOnly: true, default: undefined },
    ),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
  websiteId: t.ReadonlyOptional(ResourceIdSchema),
})

export const GatewayAccountEmbedSchema = t.Object(
  { gatewayAccount: t.Optional(GatewayAccountSchema) },
  { description: 'Gateway Account object.', readOnly: true },
)

export const WebsiteEmbedSchema = t.Object(
  { website: t.Optional(t.Object({})) },
  { description: 'Website object.', readOnly: true },
)

export const CommonPaymentCardSchema = t.Object(
  {
    bankCountry: t.ReadonlyOptional(
      t.String({ description: 'Payment instrument bank country.', readOnly: true }),
    ),
    bankName: t.ReadonlyOptional(
      t.String({ description: 'Payment instrument bank name.', readOnly: true }),
    ),
    billingAddress: t.Optional(ContactObjectSchema),
    bin: t.ReadonlyOptional(
      t.String({ description: "The card's bin (the PAN's first 6 digits).", readOnly: true }),
    ),
    brand: t.ReadonlyOptional(PaymentCardBrandSchema),
    createdTime: t.Optional(ServerTimestampSchema),
    customFields: t.Optional(ResourceCustomFieldsSchema),
    customerId: t.Optional(ResourceIdSchema),
    cvv: t.Optional(
      t.String({ description: "Card's cvv (card verification value).", writeOnly: true }),
    ),
    expMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Card's expiration month." }),
    ),
    expYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Card's expiration year." }),
    ),
    fingerprint: t.ReadonlyOptional(
      t.String({
        description:
          'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(ResourceIdSchema),
    last4: t.ReadonlyOptional(
      t.String({ description: "The PAN's last 4 digits.", readOnly: true }),
    ),
    method: t.ReadonlyOptional(
      t.Literal('payment-card', {
        description: 'The method of payment instrument.',
        readOnly: true,
      }),
    ),
    pan: t.Optional(
      t.String({ description: 'The card PAN (primary account number).', writeOnly: true }),
    ),
    riskMetadata: t.Optional(RiskMetadataSchema),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'expired', 'deactivated', 'verification-needed'], {
        description:
          'Payment instrument status. When an instrument is `active` it means it has been used at least once for an approved transaction.\nTo remove an instrument from being in use, set it as `deactivated` (see the deactivation endpoint).\n',
        default: undefined,
      }),
    ),
    updatedTime: t.Optional(ServerTimestampSchema),
  },
  { title: 'Payment Card' },
)

export const AuthTransactionLinkSchema = LinkSchema

export const CommonBankAccountSchema = t.Object(
  {
    accountNumberType: t.Optional(
      t.UnionEnum(['BBAN', 'IBAN'], {
        description:
          "Bank's account number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
        default: 'BBAN',
      }),
    ),
    accountType: t.Optional(
      t.UnionEnum(['checking', 'savings', 'other'], {
        description: "Bank's account type.",
        default: undefined,
      }),
    ),
    bankName: t.Optional(t.String({ description: "Bank's name." })),
    bic: t.Optional(t.String({ description: 'Bank Identifier Code.' })),
    billingAddress: t.Optional(ContactObjectSchema),
    createdTime: t.Optional(ServerTimestampSchema),
    customFields: t.Optional(ResourceCustomFieldsSchema),
    customerId: t.Optional(ResourceIdSchema),
    fingerprint: t.ReadonlyOptional(
      t.String({
        description:
          'A unique value to identify the bank account. It contains alphanumeric values.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(ResourceIdSchema),
    last4: t.ReadonlyOptional(
      t.String({ description: 'The last 4 digits of the bank account.', readOnly: true }),
    ),
    method: t.ReadonlyOptional(
      t.Literal('ach', { description: 'The method of payment instrument.', readOnly: true }),
    ),
    riskMetadata: t.Optional(RiskMetadataSchema),
    routingNumber: t.Optional(t.String({ description: "Bank's routing number." })),
    status: t.ReadonlyOptional(
      t.UnionEnum(['active', 'deactivated'], {
        description: 'Bank account status.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updatedTime: t.Optional(ServerTimestampSchema),
  },
  { title: 'Bank Account' },
)

export const BankAccountSchema = t.Intersect([
  CommonBankAccountSchema,
  t.Object({
    _embedded: t.ReadonlyOptional(
      t.Array(CustomerEmbedSchema, {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: t.ReadonlyOptional(
      t.Array(t.Union([SelfLinkSchema, CustomerLinkSchema]), {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
  }),
])

export const BankAccountEmbedSchema = t.Object(
  { bankAccount: t.Optional(BankAccountSchema) },
  { description: 'Bank Account object.', readOnly: true },
)

export const InvoiceDiscountSchema = t.Object(
  {
    amount: t.Optional(
      t.Number({
        format: 'double',
        description: 'Total amount that was discounted by this Coupon.',
      }),
    ),
    couponId: t.Optional(ResourceIdSchema),
    description: t.Optional(t.String({ description: 'Discount description.' })),
    redemptionId: t.Optional(ResourceIdSchema),
  },
  { readOnly: true },
)

export const CommonProductSchema = t.Object(
  {
    createdTime: t.Optional(ServerTimestampSchema),
    customFields: t.Optional(ResourceCustomFieldsSchema),
    description: t.Optional(t.String({ maxLength: 512, description: 'The product description.' })),
    id: t.ReadonlyOptional(ResourceIdSchema),
    name: t.String({
      maxLength: 255,
      example: 'Premium membership',
      description: 'The product name.',
    }),
    options: t.Optional(
      t.Array(t.String(), {
        description:
          'The product options such as color, size, etc. The product options definition does\nnot include option values. Those are defined within the plans.\n',
      }),
    ),
    requiresShipping: t.Optional(
      t.Boolean({
        example: false,
        description: 'If the product requires shipping, shipping calculations will be applied.',
      }),
    ),
    unitLabel: t.Optional(
      t.String({
        maxLength: 50,
        example: 'seat',
        description: 'The unit label, such as per `seat` or per `unit`.',
        default: 'unit',
      }),
    ),
    updatedTime: t.Optional(ServerTimestampSchema),
  },
  {
    description:
      'Products include digital goods, services, and physical goods.\nProducts appear on invoice line items. If you set a tax category identifier,\ntaxes will be calculated upon invoice generation. If it is shippable,\nshipping will be calculated upon invoice generation. Pricing and\nvariations are set within Plans.\n',
  },
)

export const ProductSchema = t.Intersect([
  CommonProductSchema,
  t.Object({
    _links: t.ReadonlyOptional(
      t.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    accountingCode: t.Optional(
      t.String({ example: '4010', description: 'The product accounting code.' }),
    ),
    taxCategoryId: t.Optional(
      t.UnionEnum(['00000', '99999', '20010', '40030', '51020', '51010', '31000', '30070'], {
        description: "The product's tax category identifier string.",
        default: undefined,
      }),
    ),
  }),
])

export const ProductEmbedSchema = t.Object(
  { product: t.Optional(ProductSchema) },
  { description: 'Product object.', readOnly: true },
)

export const PlanPriceFormulaSchema = t.Object({
  formula: t.UnionEnum(['fixed-fee', 'flat-rate', 'stairstep', 'tiered', 'volume'], {
    description:
      'The price formula determines what algorithm is used to calculate the invoice price based on a few factors,\n- the quantity in the order (which may be variable if usage pricing, otherwise determined when creating the order)\n- the price brackets data\n\nTo determine which formula is correct, please see the price formula documentation.\n',
    default: undefined,
  }),
})

export const PlanPeriodSchema = t.Object({
  length: t.Integer({ maximum: 9007199254740991, description: 'The length of time.' }),
  unit: t.UnionEnum(['day', 'week', 'month', 'year'], {
    description: 'The unit of time.',
    default: undefined,
  }),
})

export const PlanBillingTimingSchema = t.UnionEnum(['prepaid', 'postpaid'], {
  description:
    'The billing timing in relation to the service period.\nFor `prepaid` plans the customer pays when the service period starts,\nwhereas, for `postpaid` plans, the customer pays when the service period ends.\n',
  default: 'prepaid',
})

export const CommonPlanSchema = t.Object({
  createdTime: t.Optional(ServerTimestampSchema),
  currency: CurrencyCodeSchema,
  currencySign: t.ReadonlyOptional(t.String({ description: 'Currency sign.', readOnly: true })),
  customFields: t.Optional(ResourceCustomFieldsSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  isTrialOnly: t.ReadonlyOptional(
    t.Boolean({
      description: 'Whether a plan has a trial without recurring instructions.',
      readOnly: true,
    }),
  ),
  name: t.String({ description: 'The plan name, displayed on invoices and receipts.' }),
  pricing: PlanPriceFormulaSchema,
  productId: ResourceIdSchema,
  productOptions: t.Optional(
    t.Record(t.String(), t.String(), {
      example: { color: 'red', size: 'xxl' },
      description: 'Name-value pairs to specify the product options.',
    }),
  ),
  recurringInterval: t.Optional(
    t.Intersect(
      [
        PlanPeriodSchema,
        t.Object({
          billingTiming: t.Optional(PlanBillingTimingSchema),
          limit: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'The number of invoices this subscription order will generate\n(if 1, it will not generate any beyond the initial order creation).\nFor example, set this property to `12`, when the `periodUnit` is month and the\n`periodDuration` is 1, for a 1 year contract billed monthly.\n',
            }),
          ),
        }),
      ],
      { description: 'The service interval. For a one-time item, use `null`.' },
    ),
  ),
  revision: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Increments when the plan is modified. \nCompare to materialized subscription items revision.\n',
      readOnly: true,
    }),
  ),
  setup: t.Optional(
    t.Object(
      {
        price: t.Number({
          format: 'double',
          description: 'The price of a setup - 0 is a valid value (for free).',
        }),
      },
      { description: 'The setup. Set `null` if no setup.' },
    ),
  ),
  trial: t.Optional(
    t.Object(
      {
        period: PlanPeriodSchema,
        price: t.Number({
          format: 'double',
          description: 'The price of the trial. For a free trial, use `0`.',
        }),
      },
      { description: 'The trial. Set `null` if no trial.' },
    ),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const TimeUnitSchema = t.UnionEnum(['second', 'minute', 'hour', 'day', 'month', 'year'], {
  default: undefined,
})

export const TimePluralUnitSchema = t.UnionEnum(
  ['seconds', 'minutes', 'hours', 'days', 'months', 'years'],
  { default: undefined },
)

export const DueTimeShiftInstructionSchema = t.Object(
  {
    duration: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The number of the units.',
    }),
    unit: t.Union([TimeUnitSchema, TimePluralUnitSchema]),
  },
  {
    description:
      'The calculation instruction of due time.\nThis is used in conjunction with the **billing anchor** to calculate due time of invoice.\nThe chronology of due time shift is always **after**.\n',
    default: { duration: 1, unit: 'hour' },
  },
)

export const IssueTimeShiftInstructionSchema = t.Object(
  {
    chronology: t.Literal('before', {
      description: 'The chronology of the billing time relatively to the service period start.',
    }),
    duration: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The number of the units.',
    }),
    unit: t.Union([TimeUnitSchema, TimePluralUnitSchema]),
  },
  {
    description:
      'The calculation instruction of billing time.\nThis is used in conjunction with the **service period anchor** to calculate the time the invoice is issued.\n',
  },
)

export const InvoiceTimeShiftSchema = t.Object(
  {
    dueTimeShift: t.Optional(DueTimeShiftInstructionSchema),
    issueTimeShift: t.Optional(IssueTimeShiftInstructionSchema),
  },
  {
    description:
      'The invoice time shift in conjunction with `billingTiming` allows to setup different billing use cases such as:\n- Bill immediately when the service period _starts_\n- Bill immediately after the service period _ends_\n- Bill _interval of time_ before the service period _starts_\n- Bill _interval of time_ after the service period _starts_\n- Bill _interval of time_ before the service period _ends_\n- Bill _interval of time_ after the service period _ends_\nIt allows to control the billing time.\n',
  },
)

export const PlanSchema = t.Intersect([
  CommonPlanSchema,
  t.Object({
    _links: t.ReadonlyOptional(
      t.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    invoiceTimeShift: t.Optional(InvoiceTimeShiftSchema),
  }),
])

export const PlanEmbedSchema = t.Object(
  { plan: t.Optional(PlanSchema) },
  { description: 'Plan object.', readOnly: true },
)

export const ProductLinkSchema = LinkSchema

export const InvoiceItemSchema = t.Object({
  _embedded: t.ReadonlyOptional(
    t.Array(t.Union([ProductEmbedSchema, PlanEmbedSchema]), {
      minItems: 1,
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    }),
  ),
  _links: t.ReadonlyOptional(
    t.Array(t.Union([SelfLinkSchema, ProductLinkSchema]), {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  description: t.Optional(t.String({ description: "Invoice item's description." })),
  discountAmount: t.ReadonlyOptional(
    t.Number({ format: 'double', description: 'Invoice item discount amount.', readOnly: true }),
  ),
  id: t.ReadonlyOptional(ResourceIdSchema),
  periodEndTime: t.Optional(t.Date({ description: 'End time.' })),
  periodNumber: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Invoice item subscription order period number.',
    }),
  ),
  periodStartTime: t.Optional(t.Date({ description: 'Start time.' })),
  price: t.ReadonlyOptional(
    t.Number({ format: 'double', description: "Invoice item's total price.", readOnly: true }),
  ),
  productId: t.Optional(ResourceIdSchema),
  quantity: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: "Invoice item's quantity." }),
  ),
  type: t.UnionEnum(['debit', 'credit'], {
    description: "Invoice item's type.",
    default: undefined,
  }),
  unitPrice: t.Number({ format: 'double', description: "Invoice item's price." }),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const InvoiceShippingSchema = t.Object(
  {
    calculator: t.UnionEnum(['manual', 'rebilly'], {
      description: 'Shipping calculator.',
      default: undefined,
    }),
  },
  { description: 'Invoice shipping.' },
)

export const InvoiceTaxSchema = t.Object(
  {
    amount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'A sum of all invoice taxes.' }),
    ),
    calculator: t.UnionEnum(['manual', 'rebilly-taxjar'], {
      description: 'Tax calculator.',
      default: undefined,
    }),
  },
  { description: 'Invoice taxes.' },
)

export const CommonInvoiceSchema = t.Object({
  abandonedTime: t.Optional(ServerTimestampSchema),
  amount: t.ReadonlyOptional(
    t.Number({ format: 'double', description: "The invoice's amount.", readOnly: true }),
  ),
  amountDue: t.ReadonlyOptional(
    t.Number({ format: 'double', description: "The invoice's due amount.", readOnly: true }),
  ),
  autopayRetryNumber: t.ReadonlyOptional(
    t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Invoice autopay retry number.',
      default: 0,
      readOnly: true,
    }),
  ),
  autopayScheduledTime: t.Optional(t.Date({ description: 'Invoice autopay scheduled time.' })),
  billingAddress: t.Optional(ContactObjectSchema),
  collectionPeriod: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Collection period - difference between paidTime and issuedTime in days.',
      readOnly: true,
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  currency: CurrencyCodeSchema,
  delinquentCollectionPeriod: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Delinquent collection period - difference between paidTime and dueTime in days.',
      readOnly: true,
    }),
  ),
  deliveryAddress: t.Optional(ContactObjectSchema),
  discountAmount: t.ReadonlyOptional(
    t.Number({ format: 'double', description: "The invoice's discounts amount.", readOnly: true }),
  ),
  discounts: t.ReadonlyOptional(
    t.Array(InvoiceDiscountSchema, { description: 'Discounts applied.', readOnly: true }),
  ),
  dueTime: t.Optional(ServerTimestampSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  invoiceNumber: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'An auto-incrementing number based on the sequence of invoices for any particular customer.',
      readOnly: true,
    }),
  ),
  issuedTime: t.Optional(ServerTimestampSchema),
  items: t.ReadonlyOptional(
    t.Array(InvoiceItemSchema, { description: 'Invoice items array.', readOnly: true }),
  ),
  notes: t.Optional(
    t.String({ description: 'Notes for the customer which will be displayed on the invoice.' }),
  ),
  paidTime: t.Optional(ServerTimestampSchema),
  paymentFormUrl: t.ReadonlyOptional(
    t.String({
      format: 'url',
      description:
        "URL where the customer can be redirected to pay for the invoice\nwith one of the methods which are available for this customer.\nIt's an alternative to creating a new transaction with empty `methods`.\n",
      readOnly: true,
    }),
  ),
  poNumber: t.Optional(
    t.Union([
      t.String({
        example: 'PO123456',
        description: 'Purchase order number which will be displayed on the invoice.',
      }),
      t.Null(),
    ]),
  ),
  shipping: t.Optional(InvoiceShippingSchema),
  status: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Invoice status.', readOnly: true, default: undefined },
    ),
  ),
  subscriptionId: t.ReadonlyOptional(ResourceIdSchema),
  subtotalAmount: t.ReadonlyOptional(
    t.Number({ format: 'double', description: "The invoice's subtotal amount.", readOnly: true }),
  ),
  tax: t.Optional(InvoiceTaxSchema),
  updatedTime: t.Optional(ServerTimestampSchema),
  voidedTime: t.Optional(ServerTimestampSchema),
  websiteId: ResourceIdSchema,
})

export const OrganizationQuestionnaireSchema = t.Object({
  integrationType: t.Optional(
    t.String({ description: 'What kind of integration organization looks for.' }),
  ),
  launchTiming: t.Optional(t.String({ description: 'Desired time to go live.' })),
  monthlyTransactions: t.Optional(
    t.String({ description: 'The amount of monthly processed transaction.' }),
  ),
  products: t.Optional(
    t.Array(t.String(), { description: 'The list of products organization is interested in.' }),
  ),
  role: t.Optional(t.String({ description: 'The role of the owner.' })),
})

export const OrganizationSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  address: t.Optional(t.String({ maxLength: 60, description: 'The organization street address.' })),
  address2: t.Optional(
    t.String({ maxLength: 60, description: 'The organization street address.' }),
  ),
  city: t.Optional(t.String({ maxLength: 45, description: 'The organization city.' })),
  country: t.String({
    pattern: '^[A-Z]{2}$',
    description: 'The organization country ISO Alpha-2 code.',
  }),
  createdTime: t.Optional(ServerTimestampSchema),
  emails: t.Optional(ContactEmailsSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  invoiceTimeZone: t.Optional(
    t.String({
      maxLength: 50,
      description:
        'Invoice will use this time zone to display time otherwise UTC will be used. Example "America/New_York".',
    }),
  ),
  isPrimary: t.Optional(
    t.Boolean({
      description:
        'True, if Organization is primary (available to set as true only, other organizations will become as isPrimary=false).',
    }),
  ),
  name: t.String({ maxLength: 60, description: 'The organization name.' }),
  phoneNumbers: t.Optional(ContactPhoneNumbersSchema),
  postalCode: t.Optional(t.String({ maxLength: 10, description: 'The organization postal code.' })),
  questionnaire: t.Optional(OrganizationQuestionnaireSchema),
  region: t.Optional(t.String({ maxLength: 45, description: 'The organization region (state).' })),
  taxDescriptor: t.Optional(
    t.String({
      maxLength: 255,
      description: "The organization's tax label. This will be displayed on the invoice.",
    }),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const OrganizationEmbedSchema = t.Object(
  { organization: t.Optional(OrganizationSchema) },
  { description: 'Organization object.', readOnly: true },
)

export const OrganizationLinkSchema = LinkSchema

export const TransactionAllocationsLinkSchema = LinkSchema

export const RecalculateInvoiceLinkSchema = LinkSchema

export const SubscriptionLinkSchema = LinkSchema

export const InvoiceRetryScheduleInstructionSchema = t.Object(
  {
    method: t.UnionEnum(
      ['intelligent', 'immediately', 'date-interval', 'day-of-month', 'day-of-week'],
      { default: undefined },
    ),
  },
  { description: 'The calculation instruction of scheduled time.' },
)

export const GatewayAccountLinkSchema = LinkSchema

export const PaymentCardLinkSchema = LinkSchema

export const ParentTransactionLinkSchema = LinkSchema

export const RetriedTransactionLinkSchema = LinkSchema

export const RefundUrlLinkSchema = LinkSchema

export const TransactionUpdateUrlLinkSchema = LinkSchema

export const DisputeLinkSchema = LinkSchema

export const InvoicesLinkSchema = LinkSchema

export const QueryUrlLinkSchema = LinkSchema

export const LanguageIsoCodeSchema = t.String({
  pattern: '[a-zA-Z]{2}',
  example: 'US',
  description: 'Language (two letter ISO 639-1 code).',
})

export const MoneyAmountSchema = t.Number({ format: 'double', example: 10 })

export const MoneySchema = t.Object({ amount: MoneyAmountSchema, currency: CurrencyCodeSchema })

export const PurchaseBumpStatusSchema = t.UnionEnum(
  ['presented', 'rejected', 'selected', 'unknown'],
  { description: 'Bump offer status.', default: undefined },
)

export const PurchaseBumpOfferSchema = t.Object({
  bumpAmount: MoneyAmountSchema,
  bumpAmountInUsd: t.ReadonlyOptional(MoneyAmountSchema),
  customFields: t.Optional(ResourceCustomFieldsSchema),
  offerId: t.String({ description: 'Offer ID.' }),
  offerType: t.String({ example: 'bonus', description: 'Offer Type.' }),
})

export const PurchaseBumpOfferListSchema = t.Array(PurchaseBumpOfferSchema, { minItems: 1 })

export const PurchaseBumpSplitVersionNameSchema = t.String({
  description: 'The name of bump offer version, useful to make split tests.',
})

export const TransactionNotificationUrlSchema = t.String({
  format: 'uri',
  description:
    "The URL where a server-to-server POST notification will be sent.  It  will be sent when the\ntransaction's result is finalized after a timeout or an offsite interaction. Do not trust the\nnotification; follow with a GET request to confirm the result of the transaction. Please\nrespond with a 2xx HTTP status code, or we will reattempt the request again.\nThe 2 placeholders are available to use in this URI: `{id}` and `{result}`.\n",
})

export const CommonScheduleInstructionSchema = t.Object(
  {
    method: t.UnionEnum(
      ['auto', 'intelligent', 'immediately', 'date-interval', 'day-of-month', 'day-of-week'],
      { default: undefined },
    ),
  },
  { description: 'The calculation instruction of scheduled time.' },
)

export const PaymentRetrySchema = t.Object({
  afterAttemptPolicy: t.UnionEnum(['none', 'change-subscription-renewal-time'], {
    description: 'The policy on the attempt finishes.',
    default: undefined,
  }),
  afterRetryEndPolicy: t.UnionEnum(['none', 'cancel-subscription'], {
    description: 'The policy on the retry ends.',
    default: undefined,
  }),
  attempts: t.Array(
    t.Object({
      paymentInstruction: AmountAdjustmentSchema,
      scheduleInstruction: CommonScheduleInstructionSchema,
    }),
    { minItems: 1 },
  ),
})

const InvoiceModule = t.Module({
  Invoice: t.Intersect([
    CommonInvoiceSchema,
    t.Unknown(),
    t.Object({
      _embedded: t.ReadonlyOptional(
        t.Array(
          t.Union([
            CustomerEmbedSchema,
            WebsiteEmbedSchema,
            OrganizationEmbedSchema,
            LeadSourceEmbedSchema,
          ]),
          {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          },
        ),
      ),
      _links: t.ReadonlyOptional(
        t.Array(
          t.Union([
            SelfLinkSchema,
            CustomerLinkSchema,
            WebsiteLinkSchema,
            OrganizationLinkSchema,
            LeadSourceLinkSchema,
            TransactionAllocationsLinkSchema,
            RecalculateInvoiceLinkSchema,
            SubscriptionLinkSchema,
          ]),
          { minItems: 1, description: 'The links related to resource.', readOnly: true },
        ),
      ),
      customerId: t.Optional(ResourceIdSchema),
      dueReminderNumber: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of past due reminder events triggered.',
          readOnly: true,
        }),
      ),
      dueReminderTime: t.Optional(t.Union([ServerTimestampSchema, t.Null()])),
      retryInstruction: t.Optional(
        t.Object(
          {
            afterAttemptPolicies: t.Array(t.Literal('change-subscription-renewal-time'), {
              description: 'The policy on the attempt finishes.',
            }),
            afterRetryEndPolicies: t.Array(
              t.UnionEnum(['abandon-invoice', 'cancel-subscription'], { default: undefined }),
              { description: 'The policy on the retry ends.' },
            ),
            attempts: t.Array(
              t.Object({ scheduleInstruction: InvoiceRetryScheduleInstructionSchema }),
              { minItems: 1 },
            ),
          },
          { description: 'The invoice retry instruction.' },
        ),
      ),
      revision: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of times the invoice data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
          readOnly: true,
        }),
      ),
      transactions: t.ReadonlyOptional(
        t.Array(t.Ref('Transaction'), {
          description: 'Invoice transactions array.',
          readOnly: true,
        }),
      ),
      type: t.ReadonlyOptional(
        t.UnionEnum(
          ['initial', 'renewal', 'interim', 'cancellation', 'one-time', 'refund', 'charge'],
          { description: 'Invoice type.', readOnly: true, default: undefined },
        ),
      ),
    }),
  ]),
  InvoicesEmbed: t.Object(
    { invoices: t.Optional(t.Array(t.Ref('Invoice'))) },
    { description: 'Invoices collection.', readOnly: true },
  ),
  PaymentCard: t.Intersect([
    CommonPaymentCardSchema,
    t.Object({
      _embedded: t.ReadonlyOptional(
        t.Array(t.Union([t.Ref('AuthTransactionEmbed'), CustomerEmbedSchema]), {
          minItems: 1,
          description:
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          readOnly: true,
        }),
      ),
      _links: t.ReadonlyOptional(
        t.Array(
          t.Union([
            SelfLinkSchema,
            CustomerLinkSchema,
            AuthTransactionLinkSchema,
            ApprovalUrlLinkSchema,
          ]),
          { minItems: 1, description: 'The links related to resource.', readOnly: true },
        ),
      ),
      expirationReminderNumber: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of expiration reminder events triggered.',
          readOnly: true,
        }),
      ),
      expirationReminderTime: t.Optional(t.Union([ServerTimestampSchema, t.Null()])),
      stickyGatewayAccountId: t.ReadonlyOptional(
        t.String({
          description: 'Default gateway account ID used for transactions.',
          readOnly: true,
        }),
      ),
    }),
  ]),
  PaymentCardEmbed: t.Object(
    { paymentCard: t.Optional(t.Ref('PaymentCard')) },
    { description: 'Payment Card object.', readOnly: true },
  ),
  RetriedTransactionEmbed: t.Object(
    { retriedTransaction: t.Optional(t.Ref('Transaction')) },
    { description: 'Parent Transaction object.', readOnly: true },
  ),
  ParentTransactionEmbed: t.Object(
    { parentTransaction: t.Optional(t.Ref('Transaction')) },
    { description: 'Retried Transaction object.', readOnly: true },
  ),
  Transaction: t.Intersect([
    CommonTransactionSchema,
    t.Object({
      _embedded: t.ReadonlyOptional(
        t.Array(
          t.Union([
            t.Ref('ParentTransactionEmbed'),
            t.Ref('RetriedTransactionEmbed'),
            GatewayAccountEmbedSchema,
            CustomerEmbedSchema,
            LeadSourceEmbedSchema,
            WebsiteEmbedSchema,
            t.Ref('PaymentCardEmbed'),
            BankAccountEmbedSchema,
            t.Ref('InvoicesEmbed'),
          ]),
          {
            minItems: 1,
            description:
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            readOnly: true,
          },
        ),
      ),
      _links: t.ReadonlyOptional(
        t.Array(
          t.Union([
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
          { minItems: 1, description: 'The links related to resource.', readOnly: true },
        ),
      ),
      acquirerName: t.ReadonlyOptional(AcquirerNameSchema),
      arn: t.ReadonlyOptional(
        t.String({
          example: '74836950144358910018150',
          description: 'The acquirer reference number.',
          readOnly: true,
        }),
      ),
      bin: t.ReadonlyOptional(t.String({ description: 'Payment Card BIN.', readOnly: true })),
      bumpOffer: t.ReadonlyOptional(
        t.Object(
          {
            language: t.Optional(LanguageIsoCodeSchema),
            order: t.Optional(MoneySchema),
            outcome: t.Optional(PurchaseBumpStatusSchema),
            presentedOffers: t.Optional(PurchaseBumpOfferListSchema),
            selectedOffer: t.Optional(PurchaseBumpOfferSchema),
            version: t.Optional(PurchaseBumpSplitVersionNameSchema),
          },
          { description: 'Bump offer information. Null if hasBumpOffer is false.', readOnly: true },
        ),
      ),
      dcc: t.ReadonlyOptional(
        t.Object(
          {
            base: t.Optional(MoneySchema),
            outcome: t.Optional(
              t.UnionEnum(['rejected', 'selected', 'unknown'], {
                description: 'Dynamic Currency Conversion outcome.',
                default: undefined,
              }),
            ),
            quote: t.Optional(MoneySchema),
            usdMarkup: t.Optional(MoneyAmountSchema),
          },
          {
            description:
              'Dynamic Currency Conversion detailed information. Null if hasDcc is false.',
            readOnly: true,
          },
        ),
      ),
      discrepancyTime: t.ReadonlyOptional(
        t.Union([
          t.Date({
            description: 'The time of the most recent discrepancy on the transaction.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      disputeStatus: t.ReadonlyOptional(
        t.Union([
          t.UnionEnum(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown'], {
            description: "The dispute's status, else null.",
            readOnly: true,
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      disputeTime: t.ReadonlyOptional(
        t.Union([
          t.Date({ description: 'Time the dispute was created, else null.', readOnly: true }),
          t.Null(),
        ]),
      ),
      gateway: t.ReadonlyOptional(
        t.Object(
          {
            avsResponse: t.Optional(
              t.Object(
                {
                  code: t.Optional(t.String({ description: 'The response code.' })),
                  message: t.Optional(t.String({ description: 'The response message.' })),
                  originalCode: t.Optional(t.String({ description: 'The raw response code.' })),
                  originalMessage: t.Optional(
                    t.String({ description: 'The raw response message.' }),
                  ),
                },
                { description: "The AVS gateway's response." },
              ),
            ),
            cvvResponse: t.Optional(
              t.Object(
                {
                  code: t.Optional(t.String({ description: 'The response code.' })),
                  message: t.Optional(t.String({ description: 'The response message.' })),
                  originalCode: t.Optional(t.String({ description: 'The raw response code.' })),
                  originalMessage: t.Optional(
                    t.String({ description: 'The raw response message.' }),
                  ),
                },
                { description: "The CVV gateway's response." },
              ),
            ),
            response: t.Optional(
              t.Object(
                {
                  code: t.Optional(t.String({ description: "The gateway's response code." })),
                  message: t.Optional(t.String({ description: "The gateway's response message." })),
                  originalCode: t.Optional(
                    t.String({ description: "The raw, unmapped gateway's response code." }),
                  ),
                  originalMessage: t.Optional(
                    t.String({ description: "The raw, unmapped gateway's response message." }),
                  ),
                  type: t.Optional(t.String({ description: "The gateway's response type." })),
                },
                { description: "The gateway's response." },
              ),
            ),
          },
          { description: 'The related gateway information.', readOnly: true },
        ),
      ),
      gatewayAccountId: t.ReadonlyOptional(ResourceIdSchema),
      gatewayTransactionId: t.ReadonlyOptional(ResourceIdSchema),
      hadDiscrepancy: t.ReadonlyOptional(
        t.Boolean({
          description:
            'True if the transaction has been updated due to a discrepancy with its. source of truth.',
          readOnly: true,
        }),
      ),
      hasBumpOffer: t.ReadonlyOptional(
        t.Boolean({ description: 'True if transaction has a Bump offer.', readOnly: true }),
      ),
      hasDcc: t.ReadonlyOptional(
        t.Boolean({
          description: 'True if transaction has Dynamic Currency Conversion applied.',
          readOnly: true,
        }),
      ),
      isDisputed: t.ReadonlyOptional(
        t.Boolean({ description: 'True if transaction is disputed.', readOnly: true }),
      ),
      isMerchantInitiated: t.Optional(
        t.Boolean({ description: 'True if the transaction was initiated by the merchant.' }),
      ),
      isProcessedOutside: t.Optional(
        t.Boolean({ description: 'True if the transaction was processed outside of Rebilly.' }),
      ),
      isReconciled: t.ReadonlyOptional(
        t.Boolean({
          description: 'True if the transaction has been verified with gateway batch data.',
          readOnly: true,
        }),
      ),
      method: t.Optional(PaymentMethodSchema),
      notificationUrl: t.Optional(TransactionNotificationUrlSchema),
      orderId: t.Optional(
        t.String({
          description:
            "The transaction's order ID.  This ID must be unique within a 24 hour period. This field was renamed to the `requestId`.",
          deprecated: true,
        }),
      ),
      paymentInstrument: t.Optional(PaymentInstrumentSchema),
      referenceData: t.ReadonlyOptional(
        t.Union([
          t.Record(t.String(), t.String(), {
            example: { gatewayTransactionId: 'GAT123' },
            description: 'Transaction reference data.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      reportAmount: t.ReadonlyOptional(
        t.Number({
          format: 'double',
          description:
            'Transaction amount converted to organization&nbsp;selected report currency.',
          readOnly: true,
        }),
      ),
      reportCurrency: t.ReadonlyOptional(CurrencyCodeSchema),
      retriedTransactionId: t.ReadonlyOptional(ResourceIdSchema),
      retriesResult: t.ReadonlyOptional(
        t.UnionEnum(['approved', 'canceled', 'declined', 'scheduled'], {
          description: 'Retries sequence result.',
          readOnly: true,
          default: undefined,
        }),
      ),
      retryInstruction: t.Optional(PaymentRetrySchema),
      revision: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of times the transaction data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
          readOnly: true,
        }),
      ),
      riskMetadata: t.Optional(RiskMetadataSchema),
      riskScore: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          description: "The transaction's risk score.",
          readOnly: true,
        }),
      ),
      scheduledTime: t.Optional(
        t.Date({ description: 'The time the transaction is scheduled for collection.' }),
      ),
      settlementTime: t.ReadonlyOptional(
        t.Union([
          t.Date({
            description: 'The time that the transaction was settled by the banking instuition.',
            readOnly: true,
          }),
          t.Null(),
        ]),
      ),
      velocity: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'The number of transactions by the same customer in the past 24 hours.',
        }),
      ),
    }),
  ]),
  AuthTransactionEmbed: t.Object(
    { authTransaction: t.Optional(t.Ref('Transaction')) },
    { description: 'Auth Transaction object.', readOnly: true },
  ),
})

export const InvoiceSchema = InvoiceModule.Import('Invoice')

export const InvoicesEmbedSchema = InvoiceModule.Import('InvoicesEmbed')

export const PaymentCardSchema = InvoiceModule.Import('PaymentCard')

export const PaymentCardEmbedSchema = InvoiceModule.Import('PaymentCardEmbed')

export const RetriedTransactionEmbedSchema = InvoiceModule.Import('RetriedTransactionEmbed')

export const ParentTransactionEmbedSchema = InvoiceModule.Import('ParentTransactionEmbed')

export const TransactionSchema = InvoiceModule.Import('Transaction')

export const AuthTransactionEmbedSchema = InvoiceModule.Import('AuthTransactionEmbed')

export const AuthenticationOptionsSchema = t.Object({
  authTokenTtl: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The default lifetime of the auth-token in seconds.',
    }),
  ),
  credentialTtl: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The default lifetime of the credential in seconds.',
    }),
  ),
  otpRequired: t.Optional(t.Boolean({ description: 'Should OTP be required to exchange token.' })),
  passwordPattern: t.Optional(t.String({ description: 'Allowed password pattern.' })),
  resetTokenTtl: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The default lifetime of the reset-token in seconds.',
    }),
  ),
})

export const AuthenticationTokenSchema = t.Object({
  credentialId: t.ReadonlyOptional(ResourceIdSchema),
  mode: t.Optional(
    t.UnionEnum(['password', 'passwordless'], {
      description: "The token's generation mode.",
      default: 'password',
      writeOnly: true,
    }),
  ),
  otpRequired: t.Optional(
    t.Boolean({ description: 'Should OTP be required to exchange this token.' }),
  ),
  token: t.ReadonlyOptional(
    t.String({ description: 'The token identifier string.', readOnly: true }),
  ),
})

export const AuthenticationTokenMetadataSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  expiredTime: t.Optional(t.Date({ description: "Token's expired time." })),
})

export const AuthorizeNetSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiLoginId: t.String({ description: 'AuthorizeNet Gateway api login ID.' }),
        transactionKey: t.String({ description: 'AuthorizeNet Gateway Transaction Key.' }),
      }),
    }),
  ],
  { description: 'AuthorizeNet Gateway config.' },
)

export const BankAccountInstrumentSchema = t.Object(
  {
    accountNumberType: t.UnionEnum(['IBAN', 'BBAN'], {
      description:
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).",
      default: 'BBAN',
    }),
  },
  { description: 'The bank account BBAN or IBAN instrument.' },
)

export const BBANInstrumentSchema = t.Intersect(
  [
    BankAccountInstrumentSchema,
    t.Object({
      accountNumber: t.String({
        pattern: '^[0-9]+$',
        description: 'Bank Account Number.',
        writeOnly: true,
      }),
      accountType: t.UnionEnum(['checking', 'savings', 'other'], {
        description: 'Bank Account Type.',
        default: undefined,
      }),
      bankName: t.Optional(t.String({ description: 'Bank name.' })),
      bic: t.Optional(t.String({ description: 'Bank Identifier Code.' })),
      last4: t.ReadonlyOptional(
        t.String({ description: "Bank Account Number's last 4 digits.", readOnly: true }),
      ),
      routingNumber: t.String({ pattern: '^[0-9]+$', description: 'Bank Routing Number.' }),
    }),
  ],
  { description: 'Bank account BBAN instrument.' },
)

export const BBANTypeSchema = t.Object(
  {
    accountNumber: t.String({ pattern: '^[0-9]+$', description: "Bank's account number." }),
    accountNumberType: t.UnionEnum(['IBAN', 'BBAN'], {
      description:
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the BBAN.",
      default: 'BBAN',
    }),
    accountType: t.UnionEnum(['checking', 'savings', 'other'], {
      description: "Bank's account type.",
      default: undefined,
    }),
    bankName: t.Optional(t.String({ description: "Bank's name." })),
    bic: t.Optional(t.String({ description: 'Bank Identifier Code.' })),
    billingAddress: ContactObjectSchema,
    customFields: t.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    method: t.Literal('ach', { description: 'The method of payment instrument.' }),
    riskMetadata: t.Optional(RiskMetadataSchema),
    routingNumber: t.String({ pattern: '^[0-9]+$', description: "Bank's routing number." }),
  },
  { description: 'BBAN type object.' },
)

export const BamboraSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiPasscode: t.String({ description: 'Bambora Gateway API Passcode.' }),
        merchantId: t.String({ description: 'Bambora Gateway merchant ID.' }),
      }),
    }),
  ],
  { description: 'Bambora Gateway config.' },
)

export const IBANTypeSchema = t.Object(
  {
    accountNumber: t.String({
      description:
        "Bank's account number. Detailed information about all ISO 13616-compliant national IBAN formats is available in the [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n",
    }),
    accountNumberType: t.UnionEnum(['IBAN', 'BBAN'], {
      description:
        "Bank's Account Number type. A valid value is basic bank account number (BBAN) or international bank account number (IBAN).\nThis is the object for the IBAN.",
      default: 'BBAN',
    }),
    bankName: t.Optional(t.String({ description: "Bank's name." })),
    bic: t.Optional(t.String({ description: 'Bank Identifier Code.' })),
    billingAddress: ContactObjectSchema,
    customFields: t.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    method: t.Literal('ach', { description: 'The method of payment instrument.' }),
    riskMetadata: t.Optional(RiskMetadataSchema),
  },
  { description: 'IBAN type object.' },
)

export const BankAccountCreatePlainSchema = t.Union([BBANTypeSchema, IBANTypeSchema])

export const BankAccountCreateTokenSchema = t.Object({
  customFields: t.Optional(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema,
  token: t.String({ description: 'BankAccountToken ID.' }),
})

export const BankAccountTokenSchema = CommonPaymentTokenSchema

export const BankAccountUpdatePlainSchema = t.Object({
  accountType: t.Optional(
    t.UnionEnum(['checking', 'savings', 'other'], {
      description: "Bank's account type.",
      default: undefined,
    }),
  ),
  bankName: t.Optional(t.String({ description: "Bank's name." })),
  billingAddress: t.Optional(ContactObjectSchema),
  customFields: t.Optional(ResourceCustomFieldsSchema),
})

export const BitPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { token: t.String({ description: 'BitPay merchant API token.' }) },
        { description: 'BitPay credentials object.' },
      ),
    }),
  ],
  { description: 'BitPay Gateway config.' },
)

export const BlankProblemSchema = t.Object(
  {
    status: t.Optional(
      t.Integer({ minimum: 400, maximum: 599, description: 'The HTTP status code.' }),
    ),
    title: t.Optional(
      t.String({
        description:
          'A short, human-readable summary of the problem type. It SHOULD NOT change from occurrence to occurrence of the problem, except for purposes of localization.',
      }),
    ),
  },
  {
    minProperties: 1,
    description:
      'The Problem Details JSON Object [[RFC7807](https://tools.ietf.org/html/rfc7807)].',
  },
)

export const BlocklistSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  expirationTime: t.Optional(t.Date({ description: 'The blocklist expiration time.' })),
  id: t.ReadonlyOptional(ResourceIdSchema),
  type: t.UnionEnum(
    [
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
    ],
    { description: 'The blocklist type.', default: undefined },
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
  value: t.String({ description: 'The blocklist value.' }),
})

export const BlueSnapSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          password: t.String({ description: "BlueSnap merchant's api password." }),
          username: t.String({ description: "BlueSnap merchant's api username." }),
        },
        { description: 'BlueSnap credentials object.' },
      ),
    }),
  ],
  { description: 'BlueSnap config.' },
)

export const BraintreePaymentsSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        merchantAccountId: t.String({ description: 'BraintreePayments merchant account ID.' }),
        merchantId: t.String({ description: 'BraintreePayments merchant ID.' }),
        privateKey: t.String({ description: 'BraintreePayments Private Key.' }),
        publicKey: t.String({ description: 'BraintreePayments Public Key.' }),
      }),
    }),
  ],
  { description: 'BraintreePayments Gateway config.' },
)

export const CASHlibSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'CASHlib API Key.' }),
          merchantId: t.String({ description: 'CASHlib merchant id.' }),
        },
        { description: 'CASHlib credentials object.' },
      ),
    }),
  ],
  { description: 'CASHlib config.' },
)

export const CCAvenueSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accessCode: t.String({ description: 'CCAvenue access code.' }),
          merchantId: t.String({ description: 'CCAvenue merchant id.' }),
          workingKey: t.String({ description: 'CCAvenue working key.' }),
        },
        { description: 'CCAvenue credentials object.' },
      ),
    }),
  ],
  { description: 'CCAvenue config.' },
)

export const CODVoucherSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'COD Voucher API key.' }),
          apiSecret: t.String({ description: 'COD Voucher API secret.' }),
        },
        { description: 'COD Voucher credentials object.' },
      ),
    }),
  ],
  { description: 'COD Voucher config.' },
)

export const Payvision3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Payvision 3DS Servers.' },
)

export const CardinalCommerce3dsServerSchema = t.Intersect(
  [
    Payvision3dsServersSchema,
    t.Object({
      merchantId: t.String({ description: 'Cardinal MerchantId.' }),
      processorId: t.String({ description: 'Cardinal ProcessorId.' }),
      transactionPwd: t.String({ description: 'Cardinal TransactionPwd.' }),
    }),
  ],
  { description: 'CardinalCommerce 3DS Server Credentials.' },
)

export const CardknoxSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({ credentials: t.Object({ xKey: t.String({ description: 'Cardknox xKey.' }) }) }),
  ],
  { description: 'Cardknox Gateway config.' },
)

export const CashToCodeSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          cashToCodePassword: t.String({ description: 'CashToCode credentials password.' }),
          cashToCodeUsername: t.String({ description: 'CashToCode credentials Username.' }),
          merchantPassword: t.String({ description: 'Merchant credentials password.' }),
          merchantUsername: t.String({ description: 'Merchant credentials Username.' }),
        },
        { description: 'CashToCode credentials object.' },
      ),
      settings: t.Optional(
        t.Object({
          amounts: t.Optional(
            t.Array(t.Number({ format: 'double', minimum: 0 }), {
              description: 'Amounts for which to allow transactions.',
            }),
          ),
          skipAmountSelection: t.Optional(
            t.Boolean({ description: 'Skip amount selection screen.', default: false }),
          ),
        }),
      ),
    }),
  ],
  { description: 'CashToCode config.' },
)

export const CashflowsSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        authId: t.String({ description: 'Cashflows Gateway auth ID.' }),
        authPassword: t.String({ description: 'Cashflows Gateway auth password.' }),
      }),
    }),
  ],
  { description: 'Cashflows Gateway config.' },
)

export const CauriPaymentSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          privateKey: t.String({ description: "CauriPayment merchant's private key." }),
          publicKey: t.String({ description: "CauriPayment merchant's public key." }),
        },
        { description: 'CauriPayment credentials object.' },
      ),
    }),
  ],
  { description: 'CauriPayment config.' },
)

export const CayanSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        merchantKey: t.String({ description: 'Cayan Gateway merchant key.' }),
        merchantName: t.String({ description: 'Cayan Gateway merchant name.' }),
        merchantSiteId: t.String({ description: 'Cayan Gateway merchant site ID.' }),
      }),
    }),
  ],
  { description: 'Cayan Gateway config.' },
)

export const ChaseSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        coNumber: t.String({
          description: 'Chase Gateway CO Number used for delimited file reports.',
        }),
        divisionId: t.String({ description: 'Chase Gateway division ID.' }),
        partialAuth: t.Boolean({ description: 'Support for Partial Auths.', default: false }),
        password: t.String({ description: 'Chase Gateway Net Connect password.' }),
        username: t.String({ description: 'Chase Gateway Net Connect username.' }),
      }),
    }),
  ],
  { description: 'Chase Gateway config.' },
)

export const CircleSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({ apiKey: t.String() }, { description: 'Circle credentials object.' }),
    }),
  ],
  { description: 'Circle config.' },
)

export const CitadelSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          password: t.String({ description: 'Password.' }),
          storeId: t.String({ description: 'Store ID.' }),
          storeName: t.String({ description: 'Store name.' }),
          username: t.String({ description: 'Username.' }),
        },
        { description: 'Citadel credentials object.' },
      ),
    }),
  ],
  { description: 'Citadel config.' },
)

export const Clearhaus3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Clearhaus 3DS Servers.' },
)

export const ClearhausSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({ apiKey: t.String({ description: 'Clearhaus api key.' }) }),
      threeDSecureServer: t.Optional(Clearhaus3dsServersSchema),
    }),
  ],
  { description: 'Clearhaus Gateway config.' },
)

export const Clearhaus3dsServerSchema = t.Intersect(
  [
    Clearhaus3dsServersSchema,
    t.Object({
      acquirerBin: t.String({ description: 'Acquiring institution identification code.' }),
      apiKey: t.String({ description: '3DS Server Api key.' }),
      merchantId: t.String({
        description: 'Merchant account ID or Card Acceptor ID provided by the acquiring bank.',
      }),
    }),
  ],
  { description: 'Clearhaus 3DS Server Credentials.' },
)

export const CoinPaymentsSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { ipnSecret: t.String(), privateKey: t.String(), publicKey: t.String() },
        { description: 'CoinPayments credentials object.' },
      ),
    }),
  ],
  { description: 'CoinPayments config.' },
)

export const KycDocumentSubtypesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const KycDocumentTypesSchema = t.UnionEnum(
  ['identity-proof', 'address-proof', 'funds-proof', 'purchase-proof'],
  { default: undefined },
)

export const KycDocumentRejectionSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        example: 'Provided document is unreadable',
        description: 'The rejection message.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'document-unreadable',
          'document-expired',
          'document-not-matching',
          'underage-person',
          'other',
        ],
        { default: undefined },
      ),
    ),
  },
  { readOnly: true },
)

export const CommonKycDocumentSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  documentSubtype: t.Optional(KycDocumentSubtypesSchema),
  documentType: KycDocumentTypesSchema,
  fileId: t.Optional(ResourceIdSchema),
  fileIds: t.Optional(t.Array(ResourceIdSchema, { description: "Linked file object id's." })),
  id: t.ReadonlyOptional(ResourceIdSchema),
  processedTime: t.Optional(ServerTimestampSchema),
  rejectionReason: t.Optional(KycDocumentRejectionSchema),
  requestId: t.ReadonlyOptional(t.Union([ResourceIdSchema, t.Null()])),
  status: t.Readonly(
    t.UnionEnum(['pending', 'in-progress', 'accepted', 'rejected'], {
      description: 'Status of the validation.',
      readOnly: true,
      default: undefined,
    }),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const CommonKycRequestSchema = t.Object({
  createdTime: t.Optional(ServerTimestampSchema),
  documents: t.Array(
    t.Object({
      maxAttempts: t.Optional(
        t.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The number of document upload attempts. `0` treated as unlimited.',
          default: 3,
        }),
      ),
      subtypes: t.Optional(
        t.Array(KycDocumentSubtypesSchema, {
          description: 'Document subtype allowed for customer.',
        }),
      ),
      type: KycDocumentTypesSchema,
    }),
    { description: 'Documents to be requested from customer.' },
  ),
  expirationTime: t.Optional(t.Date({ description: 'Expiration date/time.' })),
  id: t.ReadonlyOptional(ResourceIdSchema),
  redirectUrl: t.Optional(
    t.String({
      format: 'uri',
      description: 'The URL to redirect the customer when an upload is completed.',
    }),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const FlexiblePlanSchema = CommonPlanSchema

export const CommonSubscriptionSchema = t.Object({
  activationTime: t.Optional(ServerTimestampSchema),
  billingAddress: t.Optional(t.Union([ContactObjectSchema, t.Null()])),
  billingStatus: t.ReadonlyOptional(
    t.UnionEnum(
      ['unpaid', 'past-due', 'delinquent', 'paid', 'voided', 'refunded', 'disputed', 'voided'],
      {
        description:
          'The billing status of the most recent invoice.  It may\nhelp you determine if you should change the service status\nsuch as suspending the service.\n',
        readOnly: true,
        default: undefined,
      },
    ),
  ),
  couponIds: t.Optional(
    t.Union([
      t.Array(t.String({ description: 'Coupon ID.' }), {
        description:
          'A list of coupons to redeem on the customer and restrict to this subscription.\nRead more about [coupons here](https://docs.rebilly.com/docs/dashboard/marketing/coupons-and-discounts/).\n\nThis parameter respects the following logic:\n\n- When not passed then applied coupons will not be changed.\n\n- When empty array passed then all applied coupon redemptions will be canceled.\n\n- When list of coupons is passed then not applied yet coupons will be applied, already applied coupons\nwill not change their state, applied coupons that are not presented in passed list will be canceled.\n\nIf list of applied coupons on pending order will be changed due to this param during update order,\n Invoice for the order will be reissued.\n',
        writeOnly: true,
      }),
      t.Null(),
    ]),
  ),
  deliveryAddress: t.Optional(t.Union([ContactObjectSchema, t.Null()])),
  id: t.ReadonlyOptional(ResourceIdSchema),
  initialInvoiceId: t.ReadonlyOptional(ResourceIdSchema),
  items: t.Optional(
    t.Array(
      t.Object({
        isGrandfathered: t.ReadonlyOptional(
          t.Boolean({
            description:
              "Indicates if the plan's current revision is greater than this item's plan revision.",
            readOnly: true,
          }),
        ),
        isModified: t.ReadonlyOptional(
          t.Boolean({
            description: 'Indicates if the plan information was modified for this subscription.',
            readOnly: true,
          }),
        ),
        plan: FlexiblePlanSchema,
        planId: t.Optional(ResourceIdSchema),
        quantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of units of the product on the given plan.',
          }),
        ),
        revision: t.ReadonlyOptional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Increments with each override change to this specific item.',
            readOnly: true,
          }),
        ),
      }),
      { minItems: 1 },
    ),
  ),
  orderType: t.Optional(
    t.UnionEnum(['subscription-order', 'one-time-order'], {
      description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
      default: 'subscription-order',
    }),
  ),
  poNumber: t.Optional(
    t.Union([
      t.String({
        example: 'PO123456',
        description: 'Purchase order number, will be displayed on the issued invoices.',
      }),
      t.Null(),
    ]),
  ),
  recentInvoiceId: t.ReadonlyOptional(ResourceIdSchema),
  voidTime: t.Optional(ServerTimestampSchema),
  websiteId: t.Optional(ResourceIdSchema),
})

export const CommonOneTimeOrderSchema = t.Intersect([
  CommonSubscriptionSchema,
  t.Object({
    status: t.ReadonlyOptional(
      t.UnionEnum(['pending', 'completed', 'abandoned'], {
        description: 'One-time order status.',
        readOnly: true,
        default: undefined,
      }),
    ),
  }),
])

export const CommonPayPalAccountSchema = t.Object(
  {
    billingAddress: ContactObjectSchema,
    createdTime: t.Optional(ServerTimestampSchema),
    customFields: t.Optional(ResourceCustomFieldsSchema),
    customerId: ResourceIdSchema,
    id: t.ReadonlyOptional(ResourceIdSchema),
    method: t.Literal('paypal', { description: 'The method of payment instrument.' }),
    riskMetadata: t.Optional(RiskMetadataSchema),
    status: t.ReadonlyOptional(
      t.UnionEnum(['inactive', 'active', 'deactivated'], {
        description: 'PayPal account status.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updatedTime: t.Optional(ServerTimestampSchema),
    username: t.ReadonlyOptional(t.String({ description: 'PayPal username.', readOnly: true })),
  },
  { title: 'PayPal Account' },
)

export const UpcomingInvoiceItemSchema = t.Object(
  {
    createdTime: t.Optional(ServerTimestampSchema),
    description: t.Optional(t.String({ description: 'Description of line item.' })),
    periodEndTime: t.Optional(
      t.Date({ description: 'Date-time when the period ends for this item.' }),
    ),
    periodStartTime: t.Optional(
      t.Date({ description: 'Date-time when the period begins for this item.' }),
    ),
    quantity: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Quantity of line item.',
    }),
    type: t.UnionEnum(['debit', 'credit'], {
      description: 'Type of line item.',
      default: undefined,
    }),
    unitPriceAmount: t.Number({
      format: 'double',
      example: 49.95,
      description: 'Unit price of the line item.',
    }),
    unitPriceCurrency: CurrencyCodeSchema,
  },
  { description: 'Line item.' },
)

export const UpcomingInvoiceItemCollectionSchema = t.Array(UpcomingInvoiceItemSchema)

export const ServicePeriodAnchorInstructionSchema = t.Object(
  {
    method: t.UnionEnum(['immediately', 'day-of-month', 'day-of-week'], { default: 'immediately' }),
  },
  {
    description:
      'Instruction for calculating the service period anchor.\nThis is used in conjunction with the **subscription start** to calculate the time the service period starts and ends.\n',
    default: { method: 'immediately' },
  },
)

export const CommonSubscriptionOrderSchema = t.Intersect([
  CommonSubscriptionSchema,
  t.Object({
    autopay: t.Optional(
      t.Boolean({
        description: 'Autopay determines if a payment attempt will be automatic.',
        default: true,
      }),
    ),
    endTime: t.Optional(ServerTimestampSchema),
    inTrial: t.ReadonlyOptional(
      t.Boolean({
        description: 'True if the subscription is currently in a trial period.',
        readOnly: true,
      }),
    ),
    invoiceTimeShift: t.Optional(t.Union([InvoiceTimeShiftSchema, t.Null()])),
    isTrialOnly: t.Optional(
      t.Boolean({
        description:
          "Whether a subscription ends after a trial period. Recurring settings are ignored if it's `true`.",
        default: false,
      }),
    ),
    lineItemSubtotal: t.ReadonlyOptional(
      t.Object(
        {
          amount: t.Optional(t.Number({ format: 'double', example: 49.95 })),
          currency: t.Optional(CurrencyCodeSchema),
        },
        {
          description:
            'Subtotal of line items in this subscription (signed value). If credits exceed debits, it will be a negative number.',
          readOnly: true,
        },
      ),
    ),
    lineItems: t.ReadonlyOptional(UpcomingInvoiceItemCollectionSchema),
    rebillNumber: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current period number.',
        readOnly: true,
      }),
    ),
    recurringInterval: t.Optional(
      t.Union([
        t.Object(
          { periodAnchorInstruction: t.Optional(ServicePeriodAnchorInstructionSchema) },
          {
            example: { $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' },
            description:
              'The recurring interval to override plan settings. To use plan settings, set `null`.\nTo use multiple plans in one subscription they all must have the same recurring period length,\nthis property allows to subscribe to different plans.\n',
          },
        ),
        t.Null(),
      ]),
    ),
    renewalTime: t.Optional(t.Date({ description: 'Subscription renewal time.' })),
    startTime: t.Optional(
      t.Union([
        t.Date({
          example: { $ref: '#/components/schemas/ReadyToPayMethods/example/2/feature' },
          description:
            "Subscription start time.  When the value is sent as null, it will use the current time. This value can't be in past more than one service period.",
        }),
        t.Null(),
      ]),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'pending',
          'active',
          'canceled',
          'churned',
          'suspended',
          'paused',
          'abandoned',
          'trial-ended',
        ],
        {
          description:
            'The status of the subscription service. A subscription starts\nin the `pending` status, and will become `active` when the\nservice period begins.\n',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    trial: t.Optional(
      t.Object(
        {
          enabled: t.Optional(
            t.Boolean({
              description:
                'Enable or disable the trial for this subscription. If enabled for plans without trial prices, the trial will be free.',
            }),
          ),
          endTime: t.Date({ description: 'The time the trial should end.' }),
        },
        {
          description:
            'To use plan defaults do not send the `trial` key, or send a `null`. value with it.',
        },
      ),
    ),
  }),
])

export const PaymentTokenSchema = t.Object(
  { token: t.String({ description: 'Payment Token ID.' }) },
  { title: 'Payment Token' },
)

export const PaymentInstrument3Schema = t.Object(
  { paymentInstrumentId: ResourceIdSchema },
  { title: 'Payment Instrument' },
)

export const PaymentMethodsSchema = t.Object(
  {
    methods: t.Optional(
      t.Array(PaymentMethodSchema, {
        description:
          'The list of available payment methods.\nOnly payment methods with at least one active gateway account are allowed.\n\nIf not specified all available payment methods will be displayed.\n\nCustomer can choose any of those as well as the payment instrument for them.\nAdditional steps will occur via a redirect to `approvalUrl`.\n',
      }),
    ),
  },
  { title: 'Payment Methods' },
)

export const PaymentInstructionSchema = t.Union([
  PaymentTokenSchema,
  PaymentInstrument3Schema,
  PaymentMethodsSchema,
])

export const CommonTransactionRequestSchema = t.Object({
  amount: t.Number({ format: 'double', example: 97.97, description: 'The transaction amount.' }),
  billingAddress: t.Optional(t.Union([ContactObjectSchema, t.Null()])),
  currency: CurrencyCodeSchema,
  customFields: t.Optional(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema,
  description: t.Optional(
    t.Union([t.String({ maxLength: 255, description: 'The payment description.' }), t.Null()]),
  ),
  gatewayAccountId: t.Optional(t.Union([ResourceIdSchema, t.Null()])),
  invoiceIds: t.Optional(
    t.Union([
      t.Array(ResourceIdSchema, { description: 'The array of invoice identifiers.' }),
      t.Null(),
    ]),
  ),
  isMerchantInitiated: t.Optional(
    t.Boolean({
      description: 'True if the transaction was initiated by the merchant.',
      default: false,
    }),
  ),
  isProcessedOutside: t.Optional(
    t.Boolean({
      description: 'True if transaction was processed outside Rebilly.',
      default: false,
    }),
  ),
  notificationUrl: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        description:
          "The URL where a server-to-server notification request type `POST` with a transaction payload will be sent when the transaction's result is finalized. Do not trust the notification; follow with a `GET` request to confirm the result of the transaction. Please respond with a `2xx` HTTP status code, or we will reattempt the request again. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.\n",
      }),
      t.Null(),
    ]),
  ),
  paymentInstruction: t.Optional(PaymentInstructionSchema),
  paymentInstrument: t.Optional(PaymentInstrumentSchema),
  processedTime: t.Optional(
    t.Date({
      description:
        'The time the transaction was processed. Can be specified only if transaction was processed outside Rebilly.',
    }),
  ),
  redirectUrl: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        description:
          "The URL to redirect the end-user when an offsite transaction is completed. Defaults to the website's configured URL. You may use `{id}` or `{result}` as placeholders in the URL and we will replace them with the transaction's id and result accordingly.",
      }),
      t.Null(),
    ]),
  ),
  requestId: t.Optional(
    t.Union([
      t.String({
        pattern: '^[\\-\\w]+$',
        maxLength: 50,
        example: '44433322-2c4y-483z-a0a9-158621f77a21',
        description:
          'The request id is **recommended**. It prevents duplicate transaction requests within a short period of time. If a duplicate request is sent with the same `requestId` it will be ignored to prevent double-billing anyone.  It must be unique within a 24-hour period.  We recommend generating a UUID v4 as its value.',
      }),
      t.Null(),
    ]),
  ),
  riskMetadata: t.Optional(RiskMetadataSchema),
  websiteId: ResourceIdSchema,
})

export const PaymentCardTokenSchema = CommonPaymentTokenSchema

export const DigitalWalletTokenSchema = CommonPaymentTokenSchema

export const PlaidAccountTokenSchema = CommonPaymentTokenSchema

export const KhelocardCardTokenSchema = CommonPaymentTokenSchema

export const CompositeTokenSchema = t.Union([
  PaymentCardTokenSchema,
  BankAccountTokenSchema,
  DigitalWalletTokenSchema,
  PlaidAccountTokenSchema,
  KhelocardCardTokenSchema,
  AlternativePaymentTokenSchema,
])

export const ConektaSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { apiKey: t.String({ description: 'Conekta private API key.' }) },
        { description: 'Conekta credentials object.' },
      ),
    }),
  ],
  { description: 'Conekta config.' },
)

export const CopprSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'Coppr api key.' }),
          organizationId: t.String({ description: "Coppr Organization's ID." }),
        },
        { description: 'Coppr credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            rebillyPublishableKey: t.Optional(
              t.String({
                description:
                  'Rebilly publishable api key. If provided a payment token will be created for each transaction.',
              }),
            ),
          },
          { description: 'Coppr settings object.' },
        ),
      ),
    }),
  ],
  { description: 'Coppr config.' },
)

export const ReadyToPayAmountSchema = t.Object(
  {
    amount: t.Number({ format: 'double', description: 'The amount.' }),
    currency: CurrencyCodeSchema,
  },
  { title: 'With amount' },
)

export const ReadyToPayItemsSchema = t.Object(
  {
    items: t.Array(
      t.Object({
        planId: ResourceIdSchema,
        quantity: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of units of the product on the given plan.',
        }),
      }),
      { minItems: 1 },
    ),
  },
  { title: 'With items' },
)

export const ReadyToPaySchema = t.Union([ReadyToPayAmountSchema, ReadyToPayItemsSchema])

export const CoreReadyToPaySchema = t.Intersect([
  t.Object({ customerId: t.Optional(ResourceIdSchema) }),
  ReadyToPaySchema,
])

export const DiscountSchema = t.Object({
  type: t.Optional(
    t.UnionEnum(['fixed', 'percent'], { description: 'Discount type.', default: undefined }),
  ),
})

export const CouponRestrictionSchema = t.Object(
  {
    type: t.UnionEnum(
      [
        'discounts-per-redemption',
        'minimum-order-amount',
        'redemptions-per-customer',
        'restrict-to-invoices',
        'restrict-to-plans',
        'restrict-to-subscriptions',
        'restrict-to-products',
        'total-redemptions',
        'paid-by-time',
      ],
      { description: "Coupon's restriction type.", default: undefined },
    ),
  },
  { description: 'Coupon restrictions.' },
)

export const CouponSchema = t.Object(
  {
    _links: t.ReadonlyOptional(
      t.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    createdTime: t.Optional(ServerTimestampSchema),
    description: t.Optional(
      t.String({
        description:
          "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
      }),
    ),
    discount: DiscountSchema,
    expiredTime: t.Optional(t.Date({ description: "Coupon's expire time (end time)." })),
    id: t.ReadonlyOptional(ResourceIdSchema),
    issuedTime: t.Date({ description: "Coupon's issued time (start time)." }),
    redemptionsCount: t.ReadonlyOptional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: "Coupon's redemptions count.",
        readOnly: true,
      }),
    ),
    restrictions: t.Optional(
      t.Array(CouponRestrictionSchema, { description: 'Coupon restrictions.' }),
    ),
    status: t.ReadonlyOptional(
      t.UnionEnum(['draft', 'issued', 'expired'], {
        description: 'If coupon enabled.',
        readOnly: true,
        default: undefined,
      }),
    ),
    updatedTime: t.Optional(ServerTimestampSchema),
  },
  { description: 'Coupons and Discounts.' },
)

export const CouponExpirationSchema = t.Object({
  expiredTime: t.Date({
    description:
      "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
  }),
})

export const RedemptionRestrictionSchema = t.Object(
  {
    type: t.UnionEnum(
      [
        'discounts-per-redemption',
        'minimum-order-amount',
        'restrict-to-invoices',
        'restrict-to-plans',
        'restrict-to-subscriptions',
        'restrict-to-products',
        'paid-by-time',
      ],
      { description: "Redemption's additional restriction type.", default: undefined },
    ),
  },
  { description: 'Redemption restrictions.' },
)

export const CouponRedemptionSchema = t.Object(
  {
    _links: t.ReadonlyOptional(
      t.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    additionalRestrictions: t.Optional(
      t.Array(RedemptionRestrictionSchema, {
        description: "Additional restrictions for coupon's redemptions.",
      }),
    ),
    canceledTime: t.ReadonlyOptional(ServerTimestampSchema),
    couponId: t.Optional(ResourceIdSchema),
    createdTime: t.ReadonlyOptional(ServerTimestampSchema),
    customerId: t.Optional(ResourceIdSchema),
    id: t.ReadonlyOptional(ResourceIdSchema),
  },
  { description: 'Coupons redemption log.' },
)

export const CredentialSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(t.Union([SelfLinkSchema, CustomerLinkSchema]), {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  customerId: t.String({ description: "The credential's customer ID." }),
  expiredTime: t.Optional(t.Date({ description: "The credential's expired time." })),
  id: t.ReadonlyOptional(ResourceIdSchema),
  password: t.String({ description: "The credential's password.", writeOnly: true }),
  username: t.String({ description: "Credential's username." }),
})

export const CredoraxSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        merchantId: t.String({ description: 'Credorax Gateway merchant ID.' }),
        merchantMd5Signature: t.String({ description: 'Credorax Gateway md5 signature.' }),
      }),
    }),
  ],
  { description: 'Credorax Gateway config.' },
)

export const CryptonatorSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchant_id: t.String({ description: 'Cryptonator merchant ID.' }),
          secret: t.String({ description: 'Cryptonator secret.' }),
        },
        { description: 'Cryptonator credentials object.' },
      ),
    }),
  ],
  { description: 'Cryptonator config.' },
)

export const CustomEventScheduleInstructionSchema = t.Object(
  { method: t.UnionEnum(['date-interval', 'day-of-month', 'day-of-week'], { default: undefined }) },
  { description: 'The calculation instruction of scheduled time.' },
)

export const CustomFieldSchema = t.Object(
  {
    _links: t.ReadonlyOptional(
      t.Array(SelfLinkSchema, {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    additionalSchema: t.Optional(t.Unknown()),
    description: t.Optional(t.String({ description: 'The custom field description.' })),
    name: t.ReadonlyOptional(
      t.String({ description: 'The name of the custom field.', readOnly: true }),
    ),
    type: t.UnionEnum(['array', 'boolean', 'datetime', 'integer', 'number', 'string', 'monetary'], {
      description:
        'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
      default: undefined,
    }),
  },
  { description: 'A separate Custom Field schema.' },
)

export const CustomerJWTSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(CustomerLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  acl: t.Optional(AclSchema),
  createdTime: t.ReadonlyOptional(t.Date({ description: 'Session created time.', readOnly: true })),
  customClaims: t.Optional(
    t.Object(
      {},
      {
        example: {
          documents: ['identity-proof', 'address-proof'],
          redirectUrl: 'https://mywebsite.com',
        },
      },
    ),
  ),
  customerId: t.ReadonlyOptional(ResourceIdSchema),
  expiredTime: t.Optional(t.Date({ description: 'Session expired time. Defaults to one hour.' })),
  id: t.ReadonlyOptional(ResourceIdSchema),
  invalidate: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether to invalidate token after exchange or not.',
      default: true,
      writeOnly: true,
    }),
  ),
  oneTimePassword: t.Optional(
    t.String({
      pattern: '^[0-9]{6}$',
      example: '123456',
      description: 'The one time password sent via an email. Should contain digits only.',
      writeOnly: true,
    }),
  ),
  token: t.ReadonlyOptional(
    t.String({ description: "The session's token used for authentication.", readOnly: true }),
  ),
  type: t.ReadonlyOptional(t.Literal('customer', { description: 'Session type.', readOnly: true })),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const TimelineActionSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['resend-email', 'redemption-cancel', 'ruleset-restore'], { default: undefined }),
    ),
  },
  { readOnly: true },
)

export const TimelineTableSchema = t.Object(
  {
    footer: t.Optional(t.String({ description: 'Data table footer.' })),
    title: t.Optional(t.String({ description: 'Data table title.' })),
    type: t.Optional(
      t.UnionEnum(['list', 'one-columns', 'two-columns', 'three-columns'], { default: undefined }),
    ),
  },
  { description: 'Additional information about Timeline message.' },
)

export const TimelineExtraDataSchema = t.Object(
  {
    actions: t.Optional(
      t.Array(TimelineActionSchema, {
        minItems: 0,
        description:
          'Actions available to a Timeline message. Can be empty in case no actions are available for a message.',
      }),
    ),
    author: t.Optional(
      t.Object(
        { userFullName: t.Optional(t.String()), userId: t.Optional(t.String()) },
        { description: 'Timeline comment author data.' },
      ),
    ),
    links: t.Optional(
      t.Array(
        t.Object({
          placeholder: t.Optional(t.String({ example: 'KYC Document' })),
          resourceId: t.Optional(ResourceIdSchema),
          resourceType: t.Optional(
            t.UnionEnum(
              [
                'kyc-document',
                'invoice',
                'subscription',
                'transaction',
                'email-message',
                'dispute',
                'coupon',
              ],
              { default: undefined },
            ),
          ),
        }),
      ),
    ),
    mentions: t.Optional(
      t.Record(t.String(), t.String({ example: { '@test@mail.com': 'userId-1' } })),
    ),
    tables: t.Optional(t.Array(TimelineTableSchema, { minItems: 0 })),
  },
  { description: 'Additional data.', readOnly: true },
)

export const CustomerTimelineSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  customData: t.Optional(
    t.Object(
      {},
      {
        example: { customAttribute: 'customValue', otherAttribute: 'otherValue' },
        description:
          'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
        writeOnly: true,
      },
    ),
  ),
  customEventType: t.Optional(
    t.Union([
      t.String({
        minLength: 1,
        maxLength: 255,
        description:
          'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
      }),
      t.Null(),
    ]),
  ),
  extraData: t.Optional(TimelineExtraDataSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  message: t.Optional(t.String({ description: 'The message that describes the message details.' })),
  occurredTime: t.Optional(ServerTimestampSchema),
  triggeredBy: t.ReadonlyOptional(
    t.UnionEnum(['rebilly', 'app', 'direct-api'], {
      description: 'Shows who or what triggered the Timeline message.',
      readOnly: true,
      default: undefined,
    }),
  ),
  type: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Timeline message type.', default: undefined },
    ),
  ),
})

export const CustomerTimelineCustomEventSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  name: t.String({
    minLength: 1,
    maxLength: 255,
    description:
      'Customer Timeline Custom Event type name. It must not be similar to any Rebilly system event.',
  }),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const CyberSourceSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accessKey: t.String({ description: 'CyberSource access key.' }),
          profileId: t.String({ description: 'CyberSource profile ID.' }),
          secretKey: t.String({ description: 'CyberSource secret key.' }),
        },
        { description: 'CyberSource credentials object.' },
      ),
    }),
  ],
  { description: 'CyberSource config.' },
)

export const DataCash3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'DataCash 3DS Servers.' },
)

export const DataCashSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        client: t.String({ description: 'DataCash Gateway client.' }),
        masterCardPayoutsClient: t.Optional(
          t.String({ description: 'DataCash Gateway client for MasterCard payouts (OCT).' }),
        ),
        masterCardPayoutsPassword: t.Optional(
          t.String({ description: 'DataCash Gateway password for MasterCard payouts (OCT).' }),
        ),
        password: t.String({ description: 'DataCash Gateway password.' }),
        reportGroup: t.Optional(t.String({ description: 'DataCash report group.' })),
        reportPassword: t.Optional(t.String({ description: 'DataCash report password.' })),
        reportUser: t.Optional(t.String({ description: 'DataCash report user.' })),
        visaPayoutsClient: t.Optional(
          t.String({ description: 'DataCash Gateway client for Visa payouts (OCT).' }),
        ),
        visaPayoutsPassword: t.Optional(
          t.String({ description: 'DataCash Gateway password for Visa payouts (OCT).' }),
        ),
      }),
      settings: t.Optional(
        t.Object(
          {
            delay: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 9007199254740991,
                description: 'Auto Capture delay (in hours).',
                default: 0,
              }),
            ),
            policy: t.Optional(
              t.Integer({ minimum: 0, maximum: 7, description: 'Policy.', default: 2 }),
            ),
          },
          { description: 'Datacash settings object.' },
        ),
      ),
      threeDSecureServer: t.Optional(DataCash3dsServersSchema),
    }),
  ],
  { description: 'DataCash Gateway config.' },
)

export const DataCash3dsServerSchema = DataCash3dsServersSchema

export const DayOfWeekLongSchema = t.UnionEnum(
  ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  { default: undefined },
)

export const DengiSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        projectId: t.String({ description: 'Dengi Gateway project ID.' }),
        publicKey: t.String({ description: 'Dengi Gateway public key.' }),
        refundKey: t.String({ description: 'Dengi Gateway refund key.' }),
      }),
    }),
  ],
  { description: 'Dengi Gateway config.' },
)

export const DetailedProblemSchema = t.Intersect([
  BlankProblemSchema,
  t.Object({
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
  }),
])

export const Directa24BanksSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const Directa24Schema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          secret_key: t.String({ description: 'Directa24 secret key.' }),
          web_pay_login: t.String({ description: 'Directa24 web pay status login.' }),
          web_pay_tran_key: t.String({ description: 'Directa24 web pay status password.' }),
          x_login: t.String({ description: 'Directa24 login.' }),
          x_tran_key: t.String({ description: 'Directa24 transaction key.' }),
        },
        { description: 'Directa24 credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            banks: t.Optional(
              t.Array(Directa24BanksSchema, {
                description: 'List of banks which will be shown to customers.',
              }),
            ),
            skipStep: t.Optional(
              t.Boolean({ description: 'Skip step for user to enter their personal information.' }),
            ),
          },
          { description: 'Directa24 settings object.' },
        ),
      ),
    }),
  ],
  { description: 'Directa24 config.' },
)

export const TransactionEmbedSchema = t.Object(
  { transaction: t.Optional(TransactionSchema) },
  { description: 'Transaction object.', readOnly: true },
)

export const TransactionLinkSchema = LinkSchema

export const DisputeSchema = t.Object({
  _embedded: t.ReadonlyOptional(
    t.Array(TransactionEmbedSchema, {
      minItems: 1,
      description:
        'Any embedded objects available that are requested by the `expand` querystring parameter.',
      readOnly: true,
    }),
  ),
  _links: t.ReadonlyOptional(
    t.Array(t.Union([SelfLinkSchema, TransactionLinkSchema]), {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  acquirerReferenceNumber: t.Optional(
    t.String({ description: "The dispute's acquirer reference number." }),
  ),
  amount: t.Number({ format: 'double', description: 'The dispute amount.' }),
  caseId: t.Optional(t.String({ description: 'The case ID for the dispute.' })),
  category: t.ReadonlyOptional(
    t.UnionEnum(
      [
        'fraud',
        'unrecognized',
        'product-not-received',
        'product-unacceptable',
        'product-not-refunded',
        'duplicate',
        'subscription-canceled',
        'uncategorized',
      ],
      { description: "The dispute's category.", readOnly: true, default: undefined },
    ),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  currency: CurrencyCodeSchema,
  customerId: t.ReadonlyOptional(
    t.String({ description: "The dispute's customer ID.", readOnly: true }),
  ),
  deadlineTime: t.Optional(t.Date({ description: 'Dispute deadline time.' })),
  id: t.ReadonlyOptional(ResourceIdSchema),
  postedTime: t.Date({ description: 'Dispute posted time.' }),
  rawResponse: t.ReadonlyOptional(
    t.String({ description: 'Dispute raw response from gateway.', readOnly: true }),
  ),
  reasonCode: t.UnionEnum(
    [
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
    ],
    { description: "The dispute's reason code.", default: undefined },
  ),
  resolvedTime: t.Optional(ServerTimestampSchema),
  status: t.UnionEnum(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown'], {
    description: "The dispute's status.",
    default: undefined,
  }),
  transactionId: t.String({ description: "The dispute's transaction ID." }),
  type: t.UnionEnum(
    [
      'information-request',
      'first-chargeback',
      'second-chargeback',
      'arbitration',
      'fraud',
      'ethoca-alert',
      'verifi-alert',
    ],
    { description: "The dispute's type.", default: undefined },
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const DocumentedProblemSchema = t.Intersect([
  t.Object({
    type: t.Optional(
      t.String({
        format: 'uri',
        description:
          'A URI reference [[RFC3986](https://tools.ietf.org/html/rfc3986)] that identifies the problem type. It should provide human-readable documentation for the problem type. When this member is not present, its value is assumed to be "about:blank".',
      }),
    ),
  }),
  BlankProblemSchema,
])

export const DragonphoenixSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          rcode: t.String({ description: 'Dragonphoenix rcode.' }),
          sid: t.String({ description: 'Dragonphoenix site ID.' }),
        },
        { description: 'Dragonphoenix credentials object.' },
      ),
    }),
  ],
  { description: 'Dragonphoenix config.' },
)

export const EBANXSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { integrationKey: t.String({ description: 'EBANX integration key.' }) },
        { description: 'EBANX credentials object.' },
      ),
    }),
  ],
  { description: 'EBANX config.' },
)

export const EMS3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'EMS 3DS Servers.' },
)

export const EMSSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          clientCertificate: t.String({ description: 'Client Certificate.' }),
          clientCertificatePassword: t.String({ description: 'Client Certificate password.' }),
          merchantName: t.Optional(
            t.String({ description: 'Merchant Name for SFTP reconciliation.' }),
          ),
          password: t.String({ description: 'EMS password.' }),
          privateKey: t.String({ description: 'Private Key.' }),
          privateKeyPassword: t.String({ description: 'Private key password.' }),
          serverCertificate: t.String({ description: 'Server Certificate.' }),
          sftpPrivateKey: t.Optional(t.String({ description: 'SFTP reconciliation private key.' })),
          storeId: t.String({ description: 'EMS store id.' }),
          userId: t.String({ description: 'EMS account id.' }),
        },
        { description: 'EMS credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            delay: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Automatic capture delay in hours.',
              }),
            ),
          },
          { description: 'EMS settings object.' },
        ),
      ),
      threeDSecureServer: t.Optional(EMS3dsServersSchema),
    }),
  ],
  { description: 'EMS e-Commerce (XML) API config.' },
)

export const EPGSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchantId: t.String({ description: 'Merchant ID.' }),
          merchantKey: t.String({ description: 'Merchant key.' }),
          merchantPassword: t.String({ description: 'Merchant password.' }),
          productId: t.String({ description: 'Product ID.' }),
        },
        { description: 'EPG credentials object.' },
      ),
    }),
  ],
  { description: 'EPG config.' },
)

export const EProSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { apiSecretKey: t.String({ description: 'EPro API secret key.' }) },
        { description: 'EPro credentials object.' },
      ),
    }),
  ],
  { description: 'EPro config.' },
)

export const EcorePaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        accountAuth: t.String({ description: 'EcorePay Account Auth.' }),
        accountId: t.String({ description: 'EcorePay Account ID.' }),
      }),
    }),
  ],
  { description: 'EcorePay Gateway config.' },
)

export const ElavonSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          ssl_merchant_id: t.String({ description: 'Elavon merchant ID.' }),
          ssl_pin: t.String({ description: 'Elavon pin.' }),
          ssl_user_id: t.String({ description: 'Elavon user ID.' }),
        },
        { description: 'Elavon credentials object.' },
      ),
    }),
  ],
  { description: 'Elavon config.' },
)

export const ProblemSchema = t.Intersect([DocumentedProblemSchema, DetailedProblemSchema])

export const ErrorSchema = t.Intersect([
  ProblemSchema,
  t.Object({ error: t.Optional(t.String({ deprecated: true })) }),
])

export const EutellerSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { password: t.String(), username: t.String() },
        { description: 'Euteller credentials object.' },
      ),
    }),
  ],
  { description: 'Euteller config.' },
)

export const FileCreateFromInlineSchema = t.Object({
  description: t.Optional(
    t.String({ example: 'My file description', description: 'The file description.' }),
  ),
  file: t.String({
    example: 'R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=',
    description: 'The file in base64 encoded format.',
  }),
  isPublic: t.Optional(
    t.Boolean({
      example: false,
      description: 'The File visibility. If public a permalink is provided.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'logo.png', description: 'The file name used for downloading.' }),
  ),
  tags: t.Optional(
    t.Array(t.String(), { example: ['test', 'tags'], description: 'The tags list.' }),
  ),
})

export const FileCreateFromUrlSchema = t.Object({
  description: t.Optional(
    t.String({ example: 'My file description', description: 'The file description.' }),
  ),
  isPublic: t.Optional(
    t.Boolean({
      example: false,
      description: 'The File visibility. If public a permalink is provided.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'logo.png', description: 'The file name used for downloading.' }),
  ),
  tags: t.Optional(
    t.Array(t.String(), { example: ['test', 'tags'], description: 'The tags list.' }),
  ),
  url: t.String({
    example: 'https://blog.rebilly.com/wp-content/uploads/2017/09/rb_LogoInverted_Small.png',
    description: 'The URL of the file to upload.',
  }),
})

export const FinTecSystemsSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { apiKey: t.String({ description: 'FinTecSystems api key.' }) },
        { description: 'FinTecSystems credentials object.' },
      ),
      settings: t.Object(
        {
          recipientBIC: t.String({ description: 'BIC of the recipient account.' }),
          recipientCountry: t.UnionEnum(['AT', 'CH', 'DE'], {
            description: 'Two letter country code.',
            default: undefined,
          }),
          recipientHolder: t.String({ description: 'Account holder of the recipient account.' }),
          recipientIBAN: t.String({ description: 'IBAN of the recipient account.' }),
        },
        { description: 'FinTecSystems settings object.' },
      ),
    }),
  ],
  { description: 'FinTecSystems config.' },
)

export const FinraxSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'Finrax API Key.' }),
          apiSecret: t.String({ description: 'Finrax API Secret.' }),
          businessId: t.String({ description: 'Finrax Business Id.' }),
        },
        { description: 'Finrax credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          { tolerancePercentage: AmountAdjustmentToleranceSchema },
          { description: 'Finrax settings object.' },
        ),
      ),
    }),
  ],
  { description: 'Finrax config.' },
)

export const FlexepinSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiKey: t.String({ description: 'Flexepin API Key.' }),
        apiSecret: t.String({ description: 'Flexepin API Secret.' }),
      }),
    }),
  ],
  { description: 'Flexepin Gateway config.' },
)

export const ForteSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        accountId: t.String({ description: 'Forte Gateway account ID.' }),
        apiAccessId: t.String({ description: 'Forte Gateway api access ID.' }),
        apiSecretKey: t.String({ description: 'Forte Gateway api secret key.' }),
        locationId: t.String({ description: 'Forte Gateway location ID.' }),
      }),
    }),
  ],
  { description: 'Forte Gateway config.' },
)

export const FundSendSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        clientId: t.String({ description: 'FundSend Gateway client ID.' }),
        secretWord: t.String({ description: 'FundSend Gateway secret word.' }),
      }),
    }),
  ],
  { description: 'FundSend Gateway config.' },
)

export const GET3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'GET 3DS Servers.' },
)

export const GETSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({ accountId: t.String({ description: 'GET Gateway account ID.' }) }),
      threeDSecureServer: t.Optional(GET3dsServersSchema),
    }),
  ],
  { description: 'GET Gateway config.' },
)

export const GatewayAccountLimitSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  cap: t.Integer({
    maximum: 9007199254740991,
    example: 1000,
    description:
      "The limit's value cap is the maximum desired value.\nIf type is money, the currency is the report currency.\nThe cap only applies to approved transactions of type `authorize` or `sale`.\n",
  }),
  createdTime: t.Optional(ServerTimestampSchema),
  endTime: t.ReadonlyOptional(
    t.Date({
      description: "The limit's current period end time. At this time, the limit will reset.",
      readOnly: true,
    }),
  ),
  frequency: t.ReadonlyOptional(
    t.UnionEnum(['daily', 'monthly'], {
      description: "The limit's period will reset according to the frequency.",
      readOnly: true,
      default: undefined,
    }),
  ),
  id: t.ReadonlyOptional(ResourceIdSchema),
  startTime: t.ReadonlyOptional(
    t.Date({ description: "The limit's current period start time.", readOnly: true }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(['monitoring', 'reached'], {
      description: 'The gateway account limit status.',
      readOnly: true,
      default: undefined,
    }),
  ),
  type: t.ReadonlyOptional(
    t.UnionEnum(['count', 'money'], {
      description:
        'The limit can be on `money` or `count` of transactions.\nIf `money` is chosen, the currency is the report currency.\n',
      readOnly: true,
      default: undefined,
    }),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
  usage: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      example: 375,
      description: "The limit's actual usage during this period.",
      readOnly: true,
    }),
  ),
})

export const GatewayAccountLimitLinkSchema = LinkSchema

export const GigadatSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accessToken: t.String({ description: 'Gigadat access token.' }),
          campaignId: t.String({ description: 'Gigadat campaign ID.' }),
          securityToken: t.String({ description: 'Gigadat security token.' }),
        },
        { description: 'Gigadat credentials object.' },
      ),
      settings: t.Optional(
        t.Object({
          sandbox: t.Boolean({
            description: 'True if gateway account is in sandbox mode.',
            default: false,
          }),
        }),
      ),
    }),
  ],
  { description: 'Gigadat config.' },
)

export const GlobalOneSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        sharedSecret: t.String({ description: 'GlobalOne Gateway shared secret.' }),
        terminalId: t.String({ description: 'GlobalOne Gateway terminal ID.' }),
      }),
    }),
  ],
  { description: 'GlobalOne Gateway config.' },
)

export const GlobalWebhookEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Rebilly webhooks event type.', default: undefined },
)

export const GooneySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'Gooney API key.' }),
          apiPassword: t.Optional(t.String({ description: 'Gooney API password.' })),
          apiSecret: t.String({ description: 'Gooney API secret.' }),
          apiUser: t.Optional(t.String({ description: 'Gooney API user.' })),
        },
        { description: 'Gooney credentials object.' },
      ),
    }),
  ],
  { description: 'Gooney config.' },
)

export const GpaysafeSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({ credentials: t.Object({ apiKey: t.String({ description: 'Gpaysafe apiKey.' }) }) }),
  ],
  { description: 'Gpaysafe Gateway config.' },
)

export const GreenboxSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          clientId: t.String({ description: 'Greenbox client ID.' }),
          clientSecret: t.String({ description: 'Greenbox client secret.' }),
          locationId: t.String({ description: 'Greenbox location ID.' }),
        },
        { description: 'Greenbox credentials object.' },
      ),
    }),
  ],
  { description: 'Greenbox config.' },
)

export const HiPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiPassword: t.String({ description: 'HiPay API password.' }),
          apiUsername: t.String({ description: 'HiPay API user name.' }),
        },
        { description: 'HiPay credentials object.' },
      ),
    }),
  ],
  { description: 'HiPay config.' },
)

export const IBANInstrumentSchema = t.Intersect(
  [
    BankAccountInstrumentSchema,
    t.Object({
      accountNumber: t.String({
        description:
          'Bank Account Number. Detailed information about all ISO 13616-compliant national IBAN formats is available in [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban).\n',
        writeOnly: true,
      }),
      bankName: t.Optional(t.String({ description: 'Bank name.' })),
      bic: t.Optional(t.String({ description: 'Bank Identifier Code.' })),
      last4: t.ReadonlyOptional(
        t.String({ description: "Bank Account Number's last 4 digits.", readOnly: true }),
      ),
    }),
  ],
  { description: 'Bank account IBAN instrument.' },
)

export const ICEPAYSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchantId: t.String({ description: 'ICEPAY merchant ID.' }),
          secretKey: t.String({ description: 'ICEPAY API secret key.' }),
        },
        { description: 'ICEPAY credentials object.' },
      ),
    }),
  ],
  { description: 'ICEPAY config.' },
)

export const INOVAPAYSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'INOVAPAY API key.' }),
          apiSecret: t.String({ description: 'INOVAPAY API secret.' }),
        },
        { description: 'INOVAPAY credentials object.' },
      ),
    }),
  ],
  { description: 'INOVAPAY config.' },
)

export const IdentityMatchesSchema = t.Object({
  containsImage: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag that indicates if there is an image that contains a face on it.',
    }),
  ),
  dateOfBirth: t.Optional(
    t.Date({ description: 'The date of birth found on the document, null if not found.' }),
  ),
  expiryDate: t.Optional(
    t.Date({ description: 'The expiry date found on the document, null if not found.' }),
  ),
  firstName: t.Optional(
    t.String({
      example: 'John',
      description: 'The customer first name if it was matched, null otherwise.',
    }),
  ),
  hasMinimalAge: t.ReadonlyOptional(
    t.Boolean({
      example: true,
      description:
        'Checks the minimal age, 21+ for USA and 18+ for all other countries. Null if dateOfBirth could not be determined.',
      readOnly: true,
    }),
  ),
  isIdentityDocument: t.Optional(
    t.Boolean({ example: true, description: 'Flag that indicates if this looks like and ID.' }),
  ),
  isPublishedOnline: t.Optional(
    t.Boolean({ example: false, description: 'If there is an exact match found online.' }),
  ),
  issueDate: t.Optional(
    t.Date({ description: 'The issued date found on the document, null if not found.' }),
  ),
  lastName: t.Optional(
    t.String({
      example: 'Doe',
      description: 'The customer last name if it was matched, null otherwise.',
    }),
  ),
  nationality: t.Optional(
    t.String({
      maxLength: 3,
      example: 'US',
      description: 'The nationality found on the document, null otherwise.',
    }),
  ),
})

export const Ilixium3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Ilixium3dsServers 3DS Servers.' },
)

export const IlixiumSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accountId: t.String({ description: 'Ilixium Gateway account ID.' }),
          digestPassword: t.String({ description: 'Ilixium Gateway digest password.' }),
          merchantId: t.String({ description: 'Ilixium Gateway merchant ID.' }),
        },
        { description: 'Ilixium credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            platform: t.Optional(
              t.UnionEnum(['itix', 'tpg'], {
                description: 'Direct API platform.',
                default: 'itix',
              }),
            ),
            useCreditEndpoint: t.Optional(
              t.Boolean({ description: 'Use previous approval credit endpoint for payouts.' }),
            ),
            useIpFrame: t.Optional(
              t.Boolean({ description: 'Force Ilixium to process via Ip Frame.' }),
            ),
            useStandaloneCreditEndpoint: t.Optional(
              t.Boolean({ description: 'Use standalone (token) credit endpoint for payouts.' }),
            ),
          },
          { description: 'Ilixium settings object.' },
        ),
      ),
      threeDSecureServer: t.Optional(Ilixium3dsServersSchema),
    }),
  ],
  { description: 'Ilixium Gateway config.' },
)

export const Ilixium3dsServerSchema = Ilixium3dsServersSchema

export const Ingenico3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Ingenico 3DS Servers.' },
)

export const IngenicoSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiKeyId: t.String({ description: 'Ingenico Gateway api key ID.' }),
        apiSecretKey: t.String({ description: 'Ingenico Gateway api secret key.' }),
        merchantId: t.String({ description: 'Ingenico Gateway merchant ID.' }),
        skipFraudService: t.Optional(t.Boolean({ description: 'Ingenico skip fraud service.' })),
      }),
      threeDSecureServer: t.Optional(Ingenico3dsServersSchema),
    }),
  ],
  { description: 'Ingenico Gateway config.' },
)

export const Ingenico3dsServerSchema = Ingenico3dsServersSchema

export const InitialInvoiceEmbedSchema = t.Object(
  { initialInvoice: t.Optional(InvoiceSchema) },
  { description: 'Initial Invoice object.', readOnly: true },
)

export const InitialInvoiceLinkSchema = LinkSchema

export const Inovio3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Inovio 3DS Servers.' },
)

export const InovioSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          password: t.String({ description: 'Inovio password.' }),
          username: t.String({ description: 'Inovio username.' }),
        },
        { description: 'Inovio credentials object.' },
      ),
      settings: t.Object(
        {
          merchantAccountId: t.String({ description: 'Inovio merchant account ID.' }),
          productId: t.String({ description: 'Inovio product ID.' }),
          websiteId: t.String({ description: 'Inovio website ID.' }),
        },
        { description: 'Inovio settings object.' },
      ),
      threeDSecureServer: t.Optional(Inovio3dsServersSchema),
    }),
  ],
  { description: 'Inovio config.' },
)

export const Inovio3dsServerSchema = Inovio3dsServersSchema

export const InstaDebitSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchantId: t.String({ description: 'InstaDebit merchant account number.' }),
          password: t.String({ description: 'InstaDebit merchant account password.' }),
        },
        { description: 'InstaDebit credentials object.' },
      ),
    }),
  ],
  { description: 'InstaDebit config.' },
)

export const IntuitSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        clientId: t.String({ description: 'The Intuit client_id key.' }),
        clientSecret: t.String({ description: 'The Intuit client_secret key.' }),
      }),
    }),
  ],
  { description: 'Intuit Gateway config.' },
)

export const ValidationErrorExtensionsSchema = t.Object({
  invalidFields: t.Optional(
    t.Array(
      t.Object({
        field: t.Optional(
          t.String({
            description: 'The field name. Dot notation is used for nested object field names.',
          }),
        ),
        message: t.Optional(t.String()),
      }),
      {
        example: [
          { field: 'field1', message: 'field1 is invalid' },
          { field: 'subObject.field2', message: 'field2 is invalid' },
          { field: 'subObject.field2', message: 'another error in the field2' },
        ],
      },
    ),
  ),
})

export const InvalidErrorSchema = t.Intersect([ErrorSchema, ValidationErrorExtensionsSchema], {
  description: 'Invalid data was sent.',
})

export const InvoiceIssueSchema = t.Object({
  dueTime: t.Optional(
    t.Union([
      t.Date({
        description: 'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
      }),
      t.Null(),
    ]),
  ),
  issuedTime: t.Optional(
    t.Union([
      t.Date({
        description: 'Invoice issued time. Will be issued immediately if `null` or omitted.',
      }),
      t.Null(),
    ]),
  ),
})

export const InvoiceLinkSchema = LinkSchema

export const InvoiceReissueSchema = t.Object({
  dueTime: t.Optional(
    t.Union([
      t.Date({
        description: 'Invoice due time. Will be set as current date-time if `null` or omitted.',
      }),
      t.Null(),
    ]),
  ),
})

export const InvoiceTaxItemSchema = t.Object({
  amount: t.Optional(t.Number({ format: 'double', description: 'Tax amount.' })),
  description: t.Optional(t.String({ description: 'Tax description.' })),
})

export const InvoiceTimelineSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  extraData: t.Optional(TimelineExtraDataSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  message: t.Optional(t.String({ description: 'The message that describes the message details.' })),
  occurredTime: t.ReadonlyOptional(ServerTimestampSchema),
  triggeredBy: t.ReadonlyOptional(
    t.UnionEnum(['rebilly', 'app', 'direct-api'], {
      description: 'Shows who or what triggered the Timeline event.',
      readOnly: true,
      default: undefined,
    }),
  ),
  type: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Timeline message type.', readOnly: true, default: undefined },
    ),
  ),
})

export const InvoiceTransactionSchema = t.Object({
  amount: t.Optional(
    t.Number({
      format: 'double',
      description:
        "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
    }),
  ),
  transactionId: t.String({ description: 'Transaction to be applied to the invoice.' }),
})

export const InvoiceTransactionAllocationSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(t.Union([InvoiceLinkSchema, TransactionLinkSchema]), {
      minItems: 2,
      maxItems: 2,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  amount: t.Optional(t.Number()),
  currency: t.Optional(CurrencyCodeSchema),
  invoiceId: t.Optional(ResourceIdSchema),
  transactionId: t.Optional(ResourceIdSchema),
})

export const IpayOptionsSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          rcode: t.String({ description: 'Ipay Options rcode.' }),
          sid: t.String({ description: 'Ipay Options website ID.' }),
        },
        { description: 'Ipay Options credentials object.' },
      ),
      settings: t.Object(
        {
          cardType: t.Optional(
            t.UnionEnum(['ideal', 'idealqr', 'sofort'], {
              description: 'Manually set the card_type for iDEAL.',
              default: undefined,
            }),
          ),
          extraStep: t.Optional(
            t.Boolean({
              description: 'Show extra step for user to enter their email and DNI number.',
            }),
          ),
          platform: t.Optional(
            t.UnionEnum(['SOAP', 'TxHandler', 'SecureHosted'], {
              description: 'Platform which IpayOptions will process.',
              default: undefined,
            }),
          ),
          subdomain: t.Optional(
            t.UnionEnum(['miglite', 'w88asiapay'], {
              description: 'Subdomain to use when sending request to IpayOptions.',
              default: undefined,
            }),
          ),
        },
        { description: 'Ipay Options settings object.' },
      ),
    }),
  ],
  { description: 'Ipay Options config.' },
)

export const JetPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        TerminalID: t.String({ description: 'JetPay Gateway terminal ID.' }),
      }),
    }),
  ],
  { description: 'JetPay Gateway config.' },
)

export const JetonSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({ apiKey: t.String({ description: 'Jeton apiKey.' }) }),
      settings: t.Optional(
        t.Object({
          method: t.UnionEnum(['CHECKOUT', 'DIRECT', 'QR', 'JETGO'], {
            description: "Jeton's method.",
            default: undefined,
          }),
        }),
      ),
    }),
  ],
  { description: 'Jeton Gateway config.' },
)

export const KhelocardSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'API key.' }),
          apiSecret: t.String({ description: 'API secret.' }),
          merchantId: t.String({ description: 'Merchant ID.' }),
          referrer: t.String({
            format: 'uri',
            description: 'The referrer URL registered on Khelocard.',
          }),
        },
        { description: 'Credentials object.' },
      ),
    }),
  ],
  { description: 'Khelocard config.' },
)

export const KhelocardCardSchema = t.Object(
  {
    _embedded: t.ReadonlyOptional(
      t.Array(CustomerEmbedSchema, {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: t.ReadonlyOptional(
      t.Array(t.Union([SelfLinkSchema, CustomerLinkSchema]), {
        minItems: 1,
        description: 'Links related to the resource.',
        readOnly: true,
      }),
    ),
    billingAddress: t.Optional(ContactObjectSchema),
    createdTime: t.Optional(ServerTimestampSchema),
    customFields: t.Optional(ResourceCustomFieldsSchema),
    customerId: t.Optional(ResourceIdSchema),
    expMonth: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Khelocard card's expiration month." }),
    ),
    expYear: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Khelocard card's expiration year." }),
    ),
    fingerprint: t.Optional(
      t.String({
        description:
          'A unique value to identify the payment instrument regardless of variable values. It contains alphanumeric values.',
      }),
    ),
    id: t.Optional(ResourceIdSchema),
    last4: t.Optional(t.String({ description: "The number's last 4 digits." })),
    method: t.Optional(
      t.Literal('Khelocard', { description: 'The method of payment instrument.' }),
    ),
    number: t.Optional(t.String({ description: "Khelocard card's masked number." })),
    riskMetadata: t.Optional(RiskMetadataSchema),
    status: t.Optional(
      t.UnionEnum(['active', 'deactivated'], {
        description: 'The payment instrument status.',
        default: undefined,
      }),
    ),
    updatedTime: t.Optional(ServerTimestampSchema),
  },
  { title: 'Khelocard Card' },
)

export const KonnektiveSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          loginId: t.String({ description: 'Konnektive API login ID.' }),
          password: t.String({ description: 'Konnektive API password.' }),
        },
        { description: 'Credentials object.' },
      ),
      settings: t.Object(
        {
          campaignId: t.String({
            description: 'Konnektive campaign ID for which the order is being placed.',
          }),
          productId: t.String({
            description: 'Konnektive campaign product ID for which the order is being placed.',
          }),
        },
        { description: 'Settings object.' },
      ),
    }),
  ],
  { description: 'Konnektive config.' },
)

export const KycDocumentSchema = t.Intersect([
  CommonKycDocumentSchema,
  t.Object({
    customerId: t.Optional(ResourceIdSchema),
    matchLevel: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2,
        example: 2,
        description: 'The level of strictness for the document matches.',
      }),
    ),
    notes: t.Optional(t.Union([t.String({ description: 'Reviewer notes.' }), t.Null()])),
    reason: t.Optional(t.String({ description: 'Reason for uploading.' })),
    reviewTime: t.Optional(t.Union([ServerTimestampSchema, t.Null()])),
    reviewerId: t.ReadonlyOptional(t.Union([ResourceIdSchema, t.Null()])),
    reviewerName: t.ReadonlyOptional(
      t.Union([
        t.String({ description: "Reviewer's first and last name.", readOnly: true }),
        t.Null(),
      ]),
    ),
  }),
])

export const ProofOfIdentitySchema = t.Intersect([
  KycDocumentSchema,
  t.Object({
    _links: t.ReadonlyOptional(
      t.Array(t.Union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema]), {
        minItems: 3,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    documentMatches: t.ReadonlyOptional(
      t.Object(
        {
          data: t.Optional(IdentityMatchesSchema),
          score: t.Optional(
            t.Number({
              format: 'double',
              example: 0.75,
              description:
                'The calculated score that represents the % of confidence that this ID represents the given customer.',
            }),
          ),
        },
        { readOnly: true },
      ),
    ),
    parsedData: t.ReadonlyOptional(
      t.Object(
        {
          data: t.Optional(IdentityMatchesSchema),
          score: t.Optional(
            t.Number({
              format: 'double',
              example: 0.75,
              description:
                'The calculated score that represents the % of confidence that this ID represents the given customer.',
            }),
          ),
        },
        { readOnly: true },
      ),
    ),
  }),
])

export const ProofOfAddressSchema = t.Intersect([
  KycDocumentSchema,
  t.Object({
    _links: t.ReadonlyOptional(
      t.Array(t.Union([SelfLinkSchema, FileLinkSchema, CustomerLinkSchema]), {
        minItems: 3,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    documentMatches: t.ReadonlyOptional(
      t.Object(
        {
          data: t.Optional(AddressMatchesSchema),
          score: t.Optional(
            t.Number({
              format: 'double',
              example: 0.75,
              description:
                'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
            }),
          ),
        },
        { readOnly: true },
      ),
    ),
    parsedData: t.ReadonlyOptional(
      t.Object(
        {
          data: t.Optional(AddressMatchesSchema),
          score: t.Optional(
            t.Number({
              format: 'double',
              example: 0.75,
              description:
                'The calculated score that represents the % of confidence that this proof of address represents the given customer.',
            }),
          ),
        },
        { readOnly: true },
      ),
    ),
  }),
])

export const ProofOfFundsSchema = KycDocumentSchema

export const ProofOfPurchaseSchema = KycDocumentSchema

export const KycDocument2Schema = t.Union([
  ProofOfIdentitySchema,
  ProofOfAddressSchema,
  ProofOfFundsSchema,
  ProofOfPurchaseSchema,
])

export const KycDocumentLinkSchema = LinkSchema

export const KycDocumentsLinkSchema = LinkSchema

export const KycGathererLinkSchema = LinkSchema

export const KycRequestSchema = t.Intersect([
  CommonKycRequestSchema,
  t.Object({
    _links: t.ReadonlyOptional(
      t.Array(t.Union([SelfLinkSchema, KycDocumentsLinkSchema, KycGathererLinkSchema]), {
        minItems: 1,
        description: 'The links related to resource.',
        readOnly: true,
      }),
    ),
    customerId: ResourceIdSchema,
    matchLevel: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 2,
        example: 2,
        description: 'The level of strictness for the document matches.',
      }),
    ),
    reason: t.Optional(t.String({ description: 'Reason for uploading.' })),
  }),
])

export const LPGSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          payoutPassword: t.Optional(t.String({ description: 'LPG payout account password.' })),
          payoutUsername: t.Optional(t.String({ description: 'LPG payout account username.' })),
          publicKey: t.String({ description: 'LPG public API key.' }),
          secureKey: t.String({ description: 'LPG secure API key.' }),
        },
        { description: 'LPG credentials object.' },
      ),
    }),
  ],
  { description: 'LPG config.' },
)

export const MiFinitySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { accountHolderId: t.String(), apiKey: t.String(), mifinityAccountNumber: t.String() },
        { description: 'MiFinity credentials object.' },
      ),
    }),
  ],
  { description: 'MiFinity config.' },
)

export const MonerisSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiToken: t.String({ description: 'Moneris Gateway api token.' }),
        storeId: t.String({ description: 'Moneris Gateway store ID.' }),
      }),
    }),
  ],
  { description: 'Moneris Gateway config.' },
)

export const MtaPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        accountId: t.String({ description: 'MTA Pay Gateway account ID.' }),
        md5key: t.String({ description: 'MTA Pay Gateway md5key.' }),
        partyId: t.String({ description: 'MTA Pay Gateway party ID.' }),
      }),
      settings: t.Object(
        {
          goods: t.String({ description: 'MTA Pay Gateway goods.' }),
          mobilePay: t.String({ description: 'MTA Pay Gateway mobile pay param.' }),
        },
        { description: 'MTA Pay settings object.' },
      ),
    }),
  ],
  { description: 'MTA Pay Gateway config.' },
)

export const MuchBetterSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'MuchBetter api key.' }),
          merchantAccountId: t.String({ description: 'MuchBetter merchant account ID.' }),
        },
        { description: 'MuchBetter credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            brandName: t.Optional(
              t.String({ description: 'MuchBetter brand name used for reporting and logo.' }),
            ),
            hasPhoneNumberRequest: t.Optional(
              t.Boolean({
                description: 'Request phone number before submitting the request to MuchBetter.',
                default: false,
              }),
            ),
          },
          { description: 'MuchBetter settings object.' },
        ),
      ),
    }),
  ],
  { description: 'MuchBetter config.' },
)

export const MyFatoorahSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { apiKey: t.String({ description: 'MyFatoorah api key.' }) },
        { description: 'MyFatoorah credentials object.' },
      ),
    }),
  ],
  { description: 'MyFatoorah config.' },
)

export const NGenius3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'NGenius 3DS Servers.' },
)

export const NGeniusSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'NGenius API key.' }),
          outletId: t.String({ description: 'NGenius outlet ID.' }),
        },
        { description: 'NGenius credentials object.' },
      ),
      threeDSecureServer: t.Optional(NGenius3dsServersSchema),
    }),
  ],
  { description: 'NGenius config.' },
)

export const NGenius3dsServerSchema = NGenius3dsServersSchema

export const NMI3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'NMI 3DS Servers.' },
)

export const NMISchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        password: t.String({ description: 'NMI Gateway store ID.' }),
        username: t.String({ description: 'NMI Gateway api token.' }),
      }),
      settings: t.Optional(
        t.Object({
          disableStoredCredentials: t.Optional(
            t.Boolean({ description: 'Disable NMI Stored Credentials (CIT/MIT).', default: false }),
          ),
        }),
      ),
      threeDSecureServer: t.Optional(NMI3dsServersSchema),
    }),
  ],
  { description: 'NMI Gateway config.' },
)

export const NeosurfSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchantId: t.String({ description: 'Neosurf merchant ID.' }),
          secretKey: t.String({ description: 'Neosurf API secret key.' }),
        },
        { description: 'Neosurf credentials object.' },
      ),
    }),
  ],
  { description: 'Neosurf config.' },
)

export const NetbankingSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          midcode: t.String({ description: 'Netbanking MID code.' }),
          midsecret: t.String({ description: 'Netbanking MID secret key.' }),
        },
        { description: 'Netbanking credentials object.' },
      ),
    }),
  ],
  { description: 'Netbanking config.' },
)

export const NetellerSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          paysafePaymentsApiPassword: t.String({
            description: 'Neteller App Paysafe Payments API Password for a private key.',
          }),
          paysafePaymentsApiUsername: t.String({
            description: 'Neteller App Paysafe Payments API Username for a private key.',
          }),
        },
        { description: 'Neteller credentials object.' },
      ),
      settings: t.Optional(
        t.Object({
          populateCustomerEmail: t.Optional(
            t.Boolean({ description: 'Populate customer email for payment.' }),
          ),
        }),
      ),
    }),
  ],
  { description: 'Neteller Gateway config.' },
)

export const NinjaWalletSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'NinjaWallet api key.' }),
          passphrase: t.String({ description: 'NinjaWallet passphrase.' }),
          secret: t.String({ description: 'NinjaWallet secret.' }),
        },
        { description: 'NinjaWallet credentials object.' },
      ),
    }),
  ],
  { description: 'NinjaWallet config.' },
)

export const NuaPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          nuaPayAccountId: t.String({ description: 'NuaPay account ID.' }),
          nuaPayApiKey: t.String({ description: 'NuaPay api key.' }),
          nuaPayCommonName: t.String({ description: 'NuaPay common name.' }),
          nuaPayOriginatorIban: t.String({ description: 'NuaPay origiantor IBAN.' }),
          nuaPayPrivateKey: t.String({ description: 'NuaPay private key.' }),
          nuaPaySerialNumber: t.String({ description: 'NuaPay serial number.' }),
        },
        { description: 'NuaPay credentials object.' },
      ),
    }),
  ],
  { description: 'NuaPay Gateway config.' },
)

export const OchaPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiPassword: t.String({ description: 'OchaPay Gateway api password.' }),
        apiUsername: t.String({ description: 'OchaPay Gateway username.' }),
        secretWord: t.String({ description: 'OchaPay Gateway secret word.' }),
      }),
    }),
  ],
  { description: 'OchaPay Gateway config.' },
)

export const OnRampSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({ apiKey: t.String() }, { description: 'OnRamp credentials object.' }),
    }),
  ],
  { description: 'OnRamp config.' },
)

export const RecentInvoiceEmbedSchema = t.Object(
  { recentInvoice: t.Optional(InvoiceSchema) },
  { description: 'Recent Invoice object.', readOnly: true },
)

export const RecentInvoiceLinkSchema = LinkSchema

export const SubscriptionMetadataSchema = t.Object({
  _embedded: t.ReadonlyOptional(
    t.Array(
      t.Union([
        RecentInvoiceEmbedSchema,
        InitialInvoiceEmbedSchema,
        CustomerEmbedSchema,
        WebsiteEmbedSchema,
        LeadSourceEmbedSchema,
      ]),
      {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      },
    ),
  ),
  _links: t.ReadonlyOptional(
    t.Array(
      t.Union([
        SelfLinkSchema,
        CustomerLinkSchema,
        InitialInvoiceLinkSchema,
        RecentInvoiceLinkSchema,
        WebsiteLinkSchema,
        ApprovalUrlLinkSchema,
      ]),
      { minItems: 1, description: 'The links related to resource.', readOnly: true },
    ),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  customFields: t.Optional(ResourceCustomFieldsSchema),
  revision: t.ReadonlyOptional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of times the order data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
      readOnly: true,
    }),
  ),
  riskMetadata: t.Optional(t.Union([RiskMetadataSchema, t.Null()])),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const OneTimeOrderSchema = t.Intersect([
  CommonOneTimeOrderSchema,
  t.Object({ customerId: t.Optional(ResourceIdSchema) }),
  SubscriptionMetadataSchema,
])

export const OnlineueberweisenSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'Onlineueberweisen API Key.' }),
          nuaPayAccountId: t.Optional(
            t.String({ description: 'NuaPay account ID for reconciliation.' }),
          ),
          nuaPayApiKey: t.Optional(t.String({ description: 'NuaPay API Key for reconciliation.' })),
        },
        { description: 'Onlineueberweisen credentials object.' },
      ),
      settings: t.Object(
        {
          payformCode: t.Optional(
            t.String({
              description: 'Onlineueberweisen payform code to use customized Payform template.',
              default: 'default',
            }),
          ),
        },
        { description: 'Onlineueberweisen settings object.' },
      ),
    }),
  ],
  { description: 'Onlineueberweisen config.' },
)

export const OrderTimelineSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  extraData: t.Optional(TimelineExtraDataSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  message: t.Optional(t.String({ description: 'The message that describes the message details.' })),
  occurredTime: t.ReadonlyOptional(ServerTimestampSchema),
  triggeredBy: t.ReadonlyOptional(
    t.UnionEnum(['rebilly', 'app', 'direct-api'], {
      description: 'Shows who or what triggered the Timeline message.',
      readOnly: true,
      default: undefined,
    }),
  ),
  type: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Timeline message type.', readOnly: true, default: undefined },
    ),
  ),
})

export const EMerchantPay3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'eMerchantPay 3DS Servers.' },
)

export const VantivLitle3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'VantivLitle 3DS Servers.' },
)

export const Walpay3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Walpay 3DS Servers.' },
)

export const Worldpay3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Worldpay 3DS Servers.' },
)

export const OtherSchema = t.Intersect(
  [
    A1Gateway3dsServersSchema,
    EMerchantPay3dsServersSchema,
    GET3dsServersSchema,
    NMI3dsServersSchema,
    Payvision3dsServersSchema,
    VantivLitle3dsServersSchema,
    Walpay3dsServersSchema,
    Worldpay3dsServersSchema,
  ],
  { description: 'Other.' },
)

export const Paay3dsServerSchema = t.Intersect(
  [
    A1Gateway3dsServersSchema,
    EMerchantPay3dsServersSchema,
    GET3dsServersSchema,
    NMI3dsServersSchema,
    Payvision3dsServersSchema,
    VantivLitle3dsServersSchema,
    Walpay3dsServersSchema,
    Worldpay3dsServersSchema,
    t.Object({
      apiKey: t.String({ description: 'Paay ApiKey.' }),
      mpiUrl: t.String({ description: 'Paay 3DS Server url.' }),
      sandboxMpiUrl: t.String({ description: 'Paay sandbox 3DS Server url.' }),
      secret: t.String({ description: 'Paay secret.' }),
    }),
  ],
  { description: 'Paay.' },
)

export const PagsmileSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        appId: t.String({ description: 'Pagsmile app ID.' }),
        merchantId: t.String({ description: 'Pagsmile merchant ID.' }),
        secretKey: t.String({ description: 'Pagsmile secret key.' }),
      }),
    }),
  ],
  { description: 'Pagsmile Gateway config.' },
)

export const Panamerican3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Panamerican 3DS Servers.' },
)

export const PanamericanSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          key: t.String({ description: "Panamerican's key." }),
          password: t.String({ description: "Panamerican's Password." }),
        },
        { description: 'Panamerican credentials object.' },
      ),
      settings: t.Object(
        {
          convertToAscii: t.Optional(
            t.Boolean({ description: 'Will convert all chars to ascii.' }),
          ),
          extraStep: t.Boolean({
            description: 'Show extra step for user to enter their ID number.',
          }),
        },
        { description: 'Panamerican settings object.' },
      ),
      threeDSecureServer: t.Optional(Panamerican3dsServersSchema),
    }),
  ],
  { description: 'Panamerican config.' },
)

export const Panamerican3dsServerSchema = Panamerican3dsServersSchema

export const PandaGatewaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiCode: t.String({ description: 'Panda Gateway api code.' }),
        merchantCode: t.String({ description: 'Panda Gateway merchant code.' }),
        signKey: t.String({ description: 'Panda Gateway sign key.' }),
      }),
    }),
  ],
  { description: 'Panda Gateway config.' },
)

export const ParamountEftSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchant_id: t.String({ description: 'Merchant account ID.' }),
          merchant_pass: t.String({ description: 'Merchant account password.' }),
          payee: t.String({ description: 'Merchant name/descriptor.' }),
        },
        { description: 'Paramount credentials object.' },
      ),
    }),
  ],
  { description: 'Paramount config.' },
)

export const ParamountInteracSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          encryptionKey: t.String({ description: 'ParamountInterac encryption key.' }),
          merchantId: t.String({ description: 'ParamountInterac merchant ID.' }),
          password: t.String({ description: 'ParamountInterac password for query.' }),
        },
        { description: 'ParamountInterac credentials object.' },
      ),
      settings: t.Optional(
        t.Object({
          sandbox: t.Boolean({
            description: 'True if gateway account is in sandbox mode.',
            default: false,
          }),
        }),
      ),
    }),
  ],
  { description: 'ParamountInterac config.' },
)

export const Pay4FunSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchantId: t.String({ description: 'Pay4Fun merchant ID.' }),
          merchantKey: t.String({ description: 'Pay4Fun merchant key.' }),
          merchantSecret: t.String({ description: 'Pay4Fun merchant secret.' }),
        },
        { description: 'Pay4Fun credentials object.' },
      ),
    }),
  ],
  { description: 'Pay4Fun config.' },
)

export const PayCashSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          emisor: t.String({ description: 'Identify of the company.' }),
          token: t.String({ description: 'Token.' }),
        },
        { description: 'PayCash credentials object.' },
      ),
    }),
  ],
  { description: 'PayCash config.' },
)

export const PayClubSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { accountNumber: t.String(), merchantId: t.Optional(t.String()), signKey: t.String() },
        { description: 'PayClub credentials object.' },
      ),
      settings: t.Optional(
        t.Object({ use3DSChannel: t.Optional(t.Boolean({ description: 'Use 3DS channel.' })) }),
      ),
    }),
  ],
  { description: 'PayClub config.' },
)

export const PayPalSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      settings: t.Object(
        {
          enableGuestCheckout: t.Optional(
            t.Boolean({
              description:
                'Allow users without PayPal accounts to pay using credit or debit cards.',
              default: false,
            }),
          ),
          redirectUrl: t.String({
            format: 'url',
            description:
              'The URL where the user will be redirected after authorizing the account on PayPal.',
          }),
        },
        { description: 'PayPal settings object.' },
      ),
    }),
  ],
  { description: 'PayPal Gateway config.' },
)

export const PayPalAccountSchema = t.Intersect([
  CommonPayPalAccountSchema,
  t.Object({
    _embedded: t.ReadonlyOptional(
      t.Array(t.Union([AuthTransactionEmbedSchema, CustomerEmbedSchema]), {
        minItems: 1,
        description:
          'Any embedded objects available that are requested by the `expand` querystring parameter.',
        readOnly: true,
      }),
    ),
    _links: t.ReadonlyOptional(
      t.Array(
        t.Union([
          SelfLinkSchema,
          CustomerLinkSchema,
          AuthTransactionLinkSchema,
          ApprovalUrlLinkSchema,
        ]),
        { minItems: 1, description: 'The links related to resource.', readOnly: true },
      ),
    ),
  }),
])

export const PayTabsSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { clientKey: t.String(), profileId: t.String(), serverKey: t.String() },
        { description: 'PayTabs credentials object.' },
      ),
    }),
  ],
  { description: 'PayTabs config.' },
)

export const PayULatamSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accountId: t.String({ description: 'PayULatam account id.' }),
          apiKey: t.String({ description: 'PayULatam API key.' }),
          apiLogin: t.String({ description: 'PayULatam API login.' }),
          merchantId: t.String({ description: 'PayULatam merchant id.' }),
        },
        { description: 'PayULatam credentials object.' },
      ),
    }),
  ],
  { description: 'PayULatam config.' },
)

export const PayeezySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiKey: t.String({ description: 'API Key.' }),
        apiSecret: t.String({ description: 'API Secret.' }),
        merchantId: t.String({ description: 'Payeezy Merchant ID.' }),
        merchantToken: t.String({ description: 'Merchant Token.' }),
      }),
    }),
  ],
  { description: 'Payeezy Gateway config.' },
)

export const PayflowSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          password: t.String({
            description: 'The password you defined while registering for the account.',
          }),
          user: t.String({
            description:
              'If you set up one or more additional users on the account, this value is the ID of the user authorized to process transactions. If, however, you have not set up additional users, USER has the same value as VENDOR.',
          }),
          vendor: t.String({
            description: 'Your merchant login ID created when you registered for the account.',
          }),
        },
        { description: 'Payflow credentials object.' },
      ),
    }),
  ],
  { description: 'Payflow config.' },
)

export const PaymenTechnologiesSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiKey: t.String({
          description: 'PaymenTechnologies API key required for query operations.',
        }),
        authenticateId: t.String({ description: 'PaymenTechnologies Gateway authenticate ID.' }),
        authenticatePw: t.String({
          description: 'PaymenTechnologies Gateway authenticate password.',
        }),
        publicKey: t.String({ description: 'PaymenTechnologies Gateway API public key.' }),
        secretKey: t.String({ description: 'PaymenTechnologies Gateway API secret key.' }),
      }),
      settings: t.Optional(
        t.Object({ use3DSEndpoint: t.Optional(t.Boolean({ description: 'Use 3DS endpoint.' })) }),
      ),
    }),
  ],
  { description: 'PaymenTechnologies Gateway config.' },
)

export const PaymentAsiaSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { apiKey: t.String() },
        { description: 'PaymentAsia credentials object.' },
      ),
    }),
  ],
  { description: 'PaymentAsia config.' },
)

export const PaymentCardCreatePlainSchema = t.Object({
  billingAddress: ContactObjectSchema,
  customFields: t.Optional(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema,
  cvv: t.Optional(
    t.String({ description: "Card's cvv (card verification value).", writeOnly: true }),
  ),
  expMonth: t.Integer({ maximum: 9007199254740991, description: "Card's expiration month." }),
  expYear: t.Integer({ maximum: 9007199254740991, description: "Card's expiration year." }),
  method: t.Literal('payment-card', { description: 'The method of payment instrument.' }),
  pan: t.String({ description: 'The card PAN (Primary Account Number).', writeOnly: true }),
  riskMetadata: t.Optional(RiskMetadataSchema),
})

export const PaymentCardCreateTokenSchema = t.Object({
  customFields: t.Optional(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema,
  token: t.String({ description: 'PaymentCardToken ID.' }),
})

export const PaymentCardDigitalWalletFeatureSchema = t.Object(
  {
    name: t.Optional(
      t.UnionEnum(['Google Pay', 'Apple Pay'], {
        description: 'The feature name.',
        default: undefined,
      }),
    ),
  },
  { title: 'Digital Wallet' },
)

export const PaymentCardUpdatePlainSchema = t.Object({
  billingAddress: t.Optional(ContactObjectSchema),
  customFields: t.Optional(ResourceCustomFieldsSchema),
  cvv: t.Optional(t.String({ description: "Card's cvv (card verification value)." })),
  expMonth: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: "Card's expiration month." }),
  ),
  expYear: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: "Card's expiration year." }),
  ),
  stickyGatewayAccountId: t.Optional(ResourceIdSchema),
})

export const PaymentInstrument2Schema = t.Union([
  PaymentCardSchema,
  BankAccountSchema,
  PayPalAccountSchema,
  KhelocardCardSchema,
  AlternativePaymentInstrument2Schema,
])

export const PaymentInstrumentCreateTokenSchema = t.Object({
  customFields: t.Optional(ResourceCustomFieldsSchema),
  customerId: ResourceIdSchema,
  token: t.String({ description: 'Payment token ID.' }),
})

export const PaymentInstrumentUpdateTokenSchema = t.Object({
  billingAddress: t.Optional(ContactObjectSchema),
  customFields: t.Optional(ResourceCustomFieldsSchema),
  token: t.Optional(t.String({ description: 'Payment token ID.' })),
})

export const PaymentsOSSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({ credentials: t.Object({ appId: t.String(), privateKey: t.String() }) }),
  ],
  { description: 'PaymentsOS config.' },
)

export const PaymeroSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { apiKey: t.String({ description: 'Paymero API key.' }) },
        { description: 'Paymero credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            amountExceeded: t.Optional(
              t.Boolean({
                description:
                  'Decline transactions when the amount received exceeds the amount requested.',
                default: false,
              }),
            ),
            mainCurrency: t.Optional(
              t.UnionEnum(['TRX', 'ETH'], {
                description: 'This will be the blockchain on which currency runs.',
                default: undefined,
              }),
            ),
            targetCurrency: t.Optional(
              t.String({
                minLength: 3,
                maxLength: 3,
                example: 'USD',
                description:
                  'This will be the currency to which you want to auto-convert the received cryptocurrency in to.',
              }),
            ),
          },
          { description: 'Paymero settings object.' },
        ),
      ),
    }),
  ],
  { description: 'Paymero config.' },
)

export const PayoutRequestSchema = CommonTransactionRequestSchema

export const PayrSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiSecurityToken: t.Optional(
          t.String({
            description: 'Hash of the password for the Alliance API (transaction reporting).',
          }),
        ),
        apiUserId: t.Optional(
          t.String({ description: 'Username for the Alliance API (transaction reporting).' }),
        ),
        clientId: t.String({ description: 'Payr Gateway client ID.' }),
        secretWord: t.String({ description: 'Payr Gateway secret word.' }),
      }),
    }),
  ],
  { description: 'Payr Gateway config.' },
)

export const Paysafe3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Paysafe 3DS Servers.' },
)

export const PaysafeSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        accountNum: t.String({ description: 'Paysafe Gateway account number.' }),
        storeId: t.String({ description: 'Paysafe Gateway store ID.' }),
        storePwd: t.String({ description: 'Paysafe Gateway store password.' }),
      }),
      threeDSecureServer: t.Optional(Paysafe3dsServersSchema),
    }),
  ],
  { description: 'Paysafe Gateway config.' },
)

export const Paysafe3dsServerSchema = Paysafe3dsServersSchema

export const PaysafecashSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({ apiKey: t.String({ description: 'Paysafecash API key.' }) }),
    }),
  ],
  { description: 'Paysafecash Gateway config.' },
)

export const PayvisionSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        memberGuid: t.String({ description: 'Payvision Gateway member guid.' }),
        memberId: t.String({ description: 'Payvision Gateway member id.' }),
      }),
      settings: t.Optional(
        t.Object(
          {
            avs: t.Optional(t.Boolean({ description: 'Payvision Gateway avs.' })),
            delay: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Payvision Gateway delay.' }),
            ),
            merchantAccountType: t.Integer({
              maximum: 9007199254740991,
              description: 'Payvision merchant account type.',
            }),
          },
          { description: 'Payvision settings object.' },
        ),
      ),
      threeDSecureServer: t.Optional(Payvision3dsServersSchema),
    }),
  ],
  { description: 'Payvision Gateway config.' },
)

export const Payvision3dsServerSchema = Payvision3dsServersSchema

export const Piastrix3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Piastrix 3DS Servers.' },
)

export const PiastrixSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          secretKey: t.String({ description: 'Secret Key.' }),
          shopId: t.String({ description: 'Shop ID.' }),
        },
        { description: 'Piastrix credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            tolerancePercentage: t.Optional(
              t.Integer({
                minimum: 0,
                maximum: 5,
                example: 5,
                description: 'Tolerance percentage for settled amount.',
              }),
            ),
          },
          { description: 'Piastrix settings object.' },
        ),
      ),
      threeDSecureServer: t.Optional(Piastrix3dsServersSchema),
    }),
  ],
  { description: 'Piastrix config.' },
)

export const Piastrix3dsServerSchema = Piastrix3dsServersSchema

export const PlugnpaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        'publisher-name': t.String({ description: 'Plugnpay Gateway member id.' }),
        'publisher-password': t.String({ description: 'Plugnpay Gateway avs.' }),
      }),
    }),
  ],
  { description: 'Plugnpay Gateway config.' },
)

export const PostFinanceSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          keyPassphrase: t.String(),
          merchantId: t.String(),
          privateKey: t.String(),
          pspId: t.String(),
          publicKey: t.String(),
          sftpKeyPassphrase: t.String(),
          sftpPrivateKey: t.String(),
          sftpUsername: t.String(),
        },
        { description: 'PostFinance credentials object.' },
      ),
    }),
  ],
  { description: 'PostFinance config.' },
)

export const PriceBasedShippingRateSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  currency: CurrencyCodeSchema,
  maxOrderSubtotal: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Maximum order subtotal for which this shipping rate is applicable (NULL if no maximum).',
    }),
  ),
  minOrderSubtotal: t.Optional(
    t.Number({
      format: 'double',
      description:
        'Minimum order subtotal for which this shipping rate is applicable, defaults to 0.00.',
      default: 0,
    }),
  ),
  name: t.String({ maxLength: 255, description: 'The shipping rate name.' }),
  price: t.Number({
    format: 'double',
    description: 'The shipping price - 0 is a valid value (for free).',
  }),
})

export const ProsaSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accessToken: t.String({ description: 'Access token.' }),
          entityId: t.String({ description: 'Entity ID.' }),
        },
        { description: 'Prosa credentials object.' },
      ),
    }),
  ],
  { description: 'Prosa config.' },
)

export const RPNSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        key: t.String({ description: 'RPN Key.' }),
        mid: t.String({ description: 'RPN MID.' }),
      }),
    }),
  ],
  { description: 'RPN Gateway config.' },
)

export const RapydSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { accessKey: t.String(), secretKey: t.String() },
        { description: 'Rapyd credentials object.' },
      ),
    }),
  ],
  { description: 'Rapyd config.' },
)

export const ReadyToPayAchMethodSchema = t.Object(
  {
    feature: t.Optional(t.Union([AchPlaidFeatureSchema, t.Null()])),
    filters: t.Optional(
      t.Array(t.String(), {
        description:
          'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      }),
    ),
    method: t.Literal('ach', { description: 'The payment method.' }),
  },
  { title: 'ACH' },
)

export const ReadyToPayGenericMethodSchema = t.Object(
  {
    filters: t.Optional(
      t.Array(t.String(), {
        description:
          'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      }),
    ),
    method: AlternativePaymentMethodsSchema,
  },
  { title: 'Generic' },
)

export const ReadyToPayPaymentCardMethodSchema = t.Object(
  {
    brands: t.Optional(
      t.Array(PaymentCardBrandSchema, {
        minItems: 1,
        description: 'The list of supported brands.',
      }),
    ),
    feature: t.Optional(t.Union([PaymentCardDigitalWalletFeatureSchema, t.Null()])),
    filters: t.Optional(
      t.Array(t.String(), {
        description:
          'For the method to be applicable any of the following filters should match.\nIf no filters sent – no restrictions applied. This follows our standard filter format.\n',
      }),
    ),
    method: t.Literal('payment-card', { description: 'The payment method.' }),
  },
  { title: 'Payment Card' },
)

export const ReadyToPayMethodsSchema = t.Array(
  t.Union([
    ReadyToPayPaymentCardMethodSchema,
    ReadyToPayAchMethodSchema,
    ReadyToPayGenericMethodSchema,
  ]),
  {
    example: [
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
  },
)

export const RealexSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        account: t.String({ description: 'Realex Gateway account.' }),
        merchantId: t.String({ description: 'Realex Gateway merchant id.' }),
        rebatePassword: t.String({ description: 'Realex Gateway rebate password.' }),
        secretKey: t.String({ description: 'Realex Gateway secret key.' }),
      }),
    }),
  ],
  { description: 'Realex Gateway config.' },
)

export const RealtimeSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        clientId: t.String({ description: 'Realtime Gateway client ID.' }),
        secretWord: t.String({ description: 'Realtime Gateway secret word.' }),
      }),
    }),
  ],
  { description: 'Realtime Gateway config.' },
)

export const RedsysSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        merchantCode: t.String({ description: 'Redsys Gateway merchant code.' }),
        secretCode: t.String({ description: 'Redsys Gateway secret code.' }),
      }),
    }),
  ],
  { description: 'Redsys Gateway config.' },
)

export const ResetPasswordTokenSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  credentialId: t.ReadonlyOptional(
    t.String({ description: "Token's credential ID.", readOnly: true }),
  ),
  expiredTime: t.Optional(t.Date({ description: 'Password expired time.' })),
  token: t.ReadonlyOptional(
    t.String({ description: "The token's identifier string.", readOnly: true }),
  ),
  username: t.String({ description: "The token's username." }),
})

export const RotessaSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { apiKey: t.String({ description: 'Rotessa api key.' }) },
        { description: 'Rotessa credentials object.' },
      ),
      settings: t.Object(
        {
          delay: t.Integer({
            maximum: 9007199254740991,
            description: 'Rotessa Gateway time delay for them to process transaction.',
          }),
        },
        { description: 'Rotessa settings object.' },
      ),
    }),
  ],
  { description: 'Rotessa config.' },
)

export const SMSVoucherSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({ credentials: t.Object({ AppId: t.String({ description: 'SMSVoucher AppId.' }) }) }),
  ],
  { description: 'SMSVoucher Gateway config.' },
)

export const SagepaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        M_ID: t.String({ description: 'Sagepay Gateway merchant ID.' }),
        M_KEY: t.String({ description: 'Sagepay Gateway merchant key.' }),
      }),
    }),
  ],
  { description: 'Sagepay Gateway config.' },
)

export const SaltarPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'SaltarPay API key.' }),
          secretKey: t.String({ description: 'SaltarPay secret key.' }),
        },
        { description: 'SaltarPay credentials object.' },
      ),
    }),
  ],
  { description: 'SaltarPay config.' },
)

export const SeamlessChexSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          publicKey: t.String({ description: 'SeamlessChex publishable key.' }),
          secretKey: t.String({ description: 'SeamlessChex secret key.' }),
        },
        { description: 'SeamlessChex credentials object.' },
      ),
    }),
  ],
  { description: 'SeamlessChex config.' },
)

export const SubscriptionSchema = t.Object({
  orderType: t.Optional(
    t.UnionEnum(['subscription-order', 'one-time-order'], {
      description: 'Specifies the type of order, a subscription or a one-time purchase.\n',
      default: undefined,
    }),
  ),
})

export const SearchSchema = t.Object({
  customers: t.ReadonlyOptional(
    t.Array(CustomerSchema, { description: 'List of returned customers.', readOnly: true }),
  ),
  invoices: t.ReadonlyOptional(
    t.Array(InvoiceSchema, { description: 'List of returned invoices.', readOnly: true }),
  ),
  orders: t.ReadonlyOptional(
    t.Array(SubscriptionSchema, { description: 'List of returned orders.', readOnly: true }),
  ),
  searched: t.ReadonlyOptional(
    t.Array(t.String(), {
      description: 'Names of searched resources, even if they returned nothing.',
      readOnly: true,
    }),
  ),
  transactions: t.ReadonlyOptional(
    t.Array(TransactionSchema, { description: 'List of returned transactions.', readOnly: true }),
  ),
})

export const SecureTrading3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'SecureTrading 3DS Servers.' },
)

export const SecureTradingSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          password: t.String({ description: 'SecureTrading web service password.' }),
          username: t.String({ description: 'SecureTrading web service username.' }),
          websiteId: t.String({ description: 'Website ID.' }),
        },
        { description: 'SecureTrading credentials object.' },
      ),
      threeDSecureServer: t.Optional(SecureTrading3dsServersSchema),
    }),
  ],
  { description: 'SecureTrading config.' },
)

export const SecureTrading3dsServerSchema = SecureTrading3dsServersSchema

export const SecurionPay3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'SecurionPay 3DS Servers.' },
)

export const SecurionPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { secretApiKey: t.String() },
        { description: 'SecurionPay credentials object.' },
      ),
      threeDSecureServer: t.Optional(SecurionPay3dsServersSchema),
    }),
  ],
  { description: 'SecurionPay config.' },
)

export const ShippingZoneSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  countries: t.Optional(
    t.Array(t.String({ pattern: '^[A-Z]{2}$', description: 'Country ISO Alpha-2 code.' }), {
      description:
        'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
    }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  isDefault: t.ReadonlyOptional(t.Unknown()),
  name: t.String({ maxLength: 255, description: 'The shipping zone name.' }),
  rates: t.Optional(
    t.Array(PriceBasedShippingRateSchema, {
      description: 'Price-based shipping rate instructions.',
    }),
  ),
  updatedTime: t.Optional(ServerTimestampSchema),
})

export const SkrillSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          accountEmail: t.String({ description: 'Email address of your Skrill merchant account.' }),
          mqiPassword: t.Optional(
            t.String({ description: 'Password used during MQI/API requests.' }),
          ),
          secretWord: t.String({
            description: 'Secret word used for MD5 signature verifications.',
          }),
        },
        { description: 'Skrill credentials object.' },
      ),
    }),
  ],
  { description: 'Skrill config.' },
)

export const SmartInvoice3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'SmartInvoice 3DS Servers.' },
)

export const SmartInvoiceSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          applicationId: t.String({ description: 'SmartInvoice application UID.' }),
          merchantId: t.String({ description: 'SmartInvoice merchant account UID.' }),
        },
        { description: 'SmartInvoice credentials object.' },
      ),
      threeDSecureServer: t.Optional(SmartInvoice3dsServersSchema),
    }),
  ],
  { description: 'SmartInvoice config.' },
)

export const SmartInvoice3dsServerSchema = SmartInvoice3dsServersSchema

export const SofortSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          configKey: t.String({ description: 'Sofort configuration key.' }),
          nuaPayAccountId: t.Optional(
            t.String({ description: 'NuaPay account ID for reconciliation.' }),
          ),
          nuaPayApiKey: t.Optional(t.String({ description: 'NuaPay API Key for reconciliation.' })),
        },
        { description: 'Sofort credentials object.' },
      ),
    }),
  ],
  { description: 'Sofort config.' },
)

export const SparkPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          secretKey: t.String({ description: 'SparkPay secret key.' }),
          shopId: t.String({ description: 'SparkPay shop ID.' }),
        },
        { description: 'SparkPay credentials object.' },
      ),
    }),
  ],
  { description: 'SparkPay config.' },
)

export const StaticGatewaySchema = t.Intersect([GatewayAccountSchema, t.Object({})], {
  description: 'StaticGateway Gateway config.',
})

export const Stripe3dsServersSchema = t.Object(
  { name: t.Optional(ThreeDSecureServerNameSchema) },
  { description: 'Stripe 3DS Servers.' },
)

export const StripeSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      settings: t.Object(
        {
          enforceOffSession: t.Optional(
            t.Boolean({
              description:
                'If `true`, `off_session` param will always be `true` in Stripe requests.',
              default: false,
            }),
          ),
          redirectUrl: t.String({
            format: 'url',
            description:
              'The URL where the user will be redirected after authorizing the account on Stripe.',
          }),
          usePaymentIntents: t.Optional(
            t.Boolean({
              description:
                'If `true` the `PaymentIntents` API will be used instead of `Charges` API.',
              default: false,
            }),
          ),
        },
        { description: 'Stripe settings object.' },
      ),
      threeDSecureServer: t.Optional(Stripe3dsServersSchema),
    }),
  ],
  { description: 'Stripe Gateway config.' },
)

export const Stripe3dsServerSchema = t.Intersect(
  [
    Stripe3dsServersSchema,
    t.Object({
      enforceThreeDSecure: t.Optional(
        t.Boolean({
          description:
            'If true, Stripe will attempt to perform 3D Secure\nand overrides any [dynamic 3D Secure Radar rules](https://stripe.com/docs/radar/rules#request-3ds).\n',
        }),
      ),
    }),
  ],
  { description: 'Stripe Integrated.' },
)

export const SubscriptionCancellationSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  appliedInvoiceId: t.ReadonlyOptional(ResourceIdSchema),
  canceledBy: t.Optional(
    t.UnionEnum(['merchant', 'customer'], {
      description: 'Who did the cancellation.',
      default: 'customer',
    }),
  ),
  canceledTime: t.ReadonlyOptional(
    t.Date({
      description:
        'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
      readOnly: true,
    }),
  ),
  churnTime: t.Date({ description: 'The time when the subscription will be deactivated.' }),
  createdTime: t.Optional(ServerTimestampSchema),
  description: t.Optional(
    t.String({ maxLength: 255, description: 'Cancel reason description in free form.' }),
  ),
  id: t.ReadonlyOptional(ResourceIdSchema),
  lineItemSubtotal: t.ReadonlyOptional(
    t.Number({
      example: 49.95,
      description:
        "Subtotal of the line items which will be added after the subscription's cancellation.",
      readOnly: true,
    }),
  ),
  lineItems: t.Optional(UpcomingInvoiceItemCollectionSchema),
  prorated: t.Optional(
    t.Boolean({
      description:
        "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
      default: false,
    }),
  ),
  proratedInvoiceId: t.ReadonlyOptional(ResourceIdSchema),
  reason: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Cancellation reason.', default: 'other' },
    ),
  ),
  status: t.Optional(
    t.UnionEnum(['draft', 'confirmed', 'completed', 'revoked'], {
      description:
        '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
      default: 'confirmed',
    }),
  ),
  subscriptionId: ResourceIdSchema,
})

export const SubscriptionCancellationStateSchema = t.Object({
  cancelCategory: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Cancel category.', readOnly: true, default: undefined },
    ),
  ),
  cancelDescription: t.ReadonlyOptional(
    t.String({
      maxLength: 255,
      description: 'Cancel reason description in free form.',
      readOnly: true,
    }),
  ),
  canceledBy: t.ReadonlyOptional(
    t.UnionEnum(['merchant', 'customer', 'rebilly'], {
      description: 'Canceled by.',
      readOnly: true,
      default: undefined,
    }),
  ),
  canceledTime: t.Optional(ServerTimestampSchema),
})

export const SubscriptionChangeSchema = t.Object({
  effectiveTime: t.Optional(
    t.Date({
      description:
        'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
    }),
  ),
  items: t.Array(
    t.Object(
      {
        plan: FlexiblePlanSchema,
        quantity: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of units of the product on the given plan.',
        }),
      },
      {
        description:
          'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
      },
    ),
    { minItems: 1 },
  ),
  keepTrial: t.Optional(
    t.Boolean({
      description:
        "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
      default: false,
    }),
  ),
  preview: t.Optional(
    t.Boolean({
      description:
        'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
      default: false,
    }),
  ),
  prorated: t.Boolean({
    description:
      'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
  }),
  renewalPolicy: t.UnionEnum(['reset', 'retain'], {
    description:
      'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
    default: undefined,
  }),
})

export const SubscriptionInvoiceSchema = t.Object({ transactionId: t.Optional(ResourceIdSchema) })

export const SubscriptionOrderSchema = t.Intersect([
  CommonSubscriptionOrderSchema,
  t.Object({
    customerId: t.Optional(ResourceIdSchema),
    renewalReminderNumber: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of renewal reminder events triggered.',
        readOnly: true,
      }),
    ),
    renewalReminderTime: t.Optional(t.Union([ServerTimestampSchema, t.Null()])),
    trialReminderNumber: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of renewal reminder events triggered.',
        readOnly: true,
      }),
    ),
    trialReminderTime: t.Optional(t.Union([ServerTimestampSchema, t.Null()])),
  }),
  SubscriptionCancellationStateSchema,
  SubscriptionMetadataSchema,
])

export const SubscriptionReactivationSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  cancellationId: t.ReadonlyOptional(ResourceIdSchema),
  createdTime: t.ReadonlyOptional(
    t.Date({ description: 'The time of resource creation (when it is posted).', readOnly: true }),
  ),
  description: t.Optional(
    t.String({ maxLength: 255, description: 'Reactivation reason description in free form.' }),
  ),
  effectiveTime: t.Optional(
    t.Date({
      description:
        'The date from which the service period would start, unless the subscription is canceled but still active.\nIn case the susbcription is still active, the subscription will continue the current service period.\nIf omitted, it will default to the current time.\n',
    }),
  ),
  id: t.ReadonlyOptional(ResourceIdSchema),
  renewalTime: t.Optional(
    t.Date({
      description:
        'The time of the next subscription renewal. If omitted then it is computed from the effective time.\nIf the subscription is canceled but active it is ignored, so the next renewal will happen as scheduled.\n',
    }),
  ),
  subscriptionId: ResourceIdSchema,
})

export const TWINTSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          cashRegisterId: t.String({ description: 'Cash register ID.' }),
          keyPassphrase: t.String({ description: "TWINT key's passphrase." }),
          privateKey: t.String({ description: 'TWINT private key.' }),
          publicKey: t.String({ description: 'TWINT public key.' }),
          storeUuid: t.String({ description: 'TWINT store UUID.' }),
        },
        { description: 'TWINT credentials object.' },
      ),
      settings: t.Object(
        { cashRegisterType: t.String({ description: 'TWINT cash register type.' }) },
        { description: 'TWINT settings object.' },
      ),
    }),
  ],
  { description: 'TWINT config.' },
)

export const TestProcessor3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'TestProcessor3dsServers 3DS Servers.' },
)

export const TestProcessorSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({ threeDSecureServer: t.Optional(TestProcessor3dsServersSchema) }),
  ],
  { description: 'TestProcessor Gateway config.' },
)

export const TestProcessor3dsServerSchema = TestProcessor3dsServersSchema

export const ThreeDSecureSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  amount: t.Number({ format: 'double', description: 'Transaction amount.' }),
  cavv: t.Optional(
    t.String({ description: 'The 3D Secure entry cardholder authentication verification value.' }),
  ),
  createdTime: t.Optional(ServerTimestampSchema),
  currency: CurrencyCodeSchema,
  customerId: ResourceIdSchema,
  eci: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The 3D Secure entry electronic commerce indicator.',
    }),
  ),
  enrolled: t.UnionEnum(['Y', 'N', 'U'], {
    description: 'Is the cardholder enrolled in 3DSecure.',
    default: undefined,
  }),
  enrollmentEci: t.String({ description: 'The 3D Secure entry enrollment eci.' }),
  gatewayAccountId: ResourceIdSchema,
  id: t.ReadonlyOptional(ResourceIdSchema),
  payerAuthResponseStatus: t.Optional(
    t.UnionEnum(['Y', 'N', 'U', 'A'], {
      description: 'The 3D Secure entry Auth Response Status.',
      default: undefined,
    }),
  ),
  paymentCardId: ResourceIdSchema,
  signatureVerification: t.Optional(
    t.UnionEnum(['Y', 'N'], { description: 'If signature was verified.', default: undefined }),
  ),
  websiteId: ResourceIdSchema,
  xid: t.Optional(t.String({ description: 'The 3D Secure entry transaction Id.' })),
})

export const WorldlineAtosFrankfurt3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'WorldlineAtosFrankfurt 3DS Servers.' },
)

export const ThreeDSecureIO3dsServerSchema = t.Intersect(
  [
    WorldlineAtosFrankfurt3dsServersSchema,
    TestProcessor3dsServersSchema,
    EMS3dsServersSchema,
    t.Object({
      merchantAcquirerBinMastercard: t.String({
        minLength: 6,
        maxLength: 11,
        description: 'Mastercard Acquirer BIN.',
      }),
      merchantAcquirerBinVisa: t.String({
        minLength: 6,
        maxLength: 11,
        description: 'Visa Acquirer BIN.',
      }),
      merchantCountry: t.String({
        maxLength: 2,
        example: 'US',
        description: 'Merchant Country ISO Alpha-2 Code.',
      }),
      merchantId: t.String({ maxLength: 35, description: 'Merchant Id.' }),
      merchantName: t.String({ maxLength: 40, description: 'Merchant Name.' }),
      merchantUrl: t.String({ maxLength: 2048, description: 'Merchant URL.' }),
      transactionType: t.Optional(
        t.UnionEnum(['01', '03', '10', '11', '28'], {
          description:
            '01 - Goods/Service Purchase\n03 - Check Acceptance\n10 - Account Funding\n11 - Quasi-Cash Transaction\n28 - Prepaid Activation and Load\n\nIdentifies the type of transaction being authenticated.\n',
          default: undefined,
        }),
      ),
      v1: t.Optional(
        t.Boolean({
          description:
            'Value determines if requests can use version 1 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
        }),
      ),
      v2: t.Optional(
        t.Boolean({
          description:
            'Value determines if requests will attempt version 2 of 3DS.\nIn case both v1 and v2 are enabled it will prefer v2.\nIf v2 is not supported for the issuer, it will coalesce to v1.\n',
        }),
      ),
    }),
  ],
  { description: 'ThreeDSecureIO3dsServer.' },
)

export const TimeIso8601ExtendedSchema = t.String({
  pattern:
    '^(([01][0-9]|2[0-3]):([0-5][0-9])(?::([0-5][0-9]))?)((?:[+-](?:0[0-9]|1[12])(?::?[0-5][0-9])?)|Z)?$',
  description: 'Extended ISO-8601 format of time.',
})

export const ToditoCashSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { apiKey: t.String({ description: 'ToditoCash API key.' }) },
        { description: 'ToditoCash credentials object.' },
      ),
    }),
  ],
  { description: 'ToditoCash config.' },
)

export const TransactionQuerySchema = t.Object({
  amount: t.ReadonlyOptional(
    t.Number({ format: 'double', description: "The transaction's amount.", readOnly: true }),
  ),
  currency: t.ReadonlyOptional(CurrencyCodeSchema),
  result: t.ReadonlyOptional(
    t.UnionEnum(['abandoned', 'approved', 'canceled', 'declined', 'unknown'], {
      description: 'Transaction result.',
      readOnly: true,
      default: undefined,
    }),
  ),
  status: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Transaction status.', readOnly: true, default: undefined },
    ),
  ),
})

export const TransactionRefundSchema = t.Object({
  amount: t.Number({ format: 'double', description: 'Refund amount.' }),
})

export const TransactionRequestSchema = t.Intersect([
  CommonTransactionRequestSchema,
  t.Unknown(),
  t.Object({
    type: t.Optional(
      t.UnionEnum(['3ds-authentication', 'sale', 'authorize'], {
        description:
          'The type of transaction requested.\nYou should always include the type within your API request.\nThis supports a limited subset of Transaction types.  To refund or void, use the refund endpoint.\nTo `capture` use the `sale` type. If any existing `authorize` transactions are eligible, then they will be captured and the `sale` will be converted to a `capture` type.\n',
        default: undefined,
      }),
    ),
  }),
])

export const TransactionTimelineSchema = t.Object({
  _links: t.ReadonlyOptional(
    t.Array(SelfLinkSchema, {
      minItems: 1,
      description: 'The links related to resource.',
      readOnly: true,
    }),
  ),
  extraData: t.Optional(TimelineExtraDataSchema),
  id: t.ReadonlyOptional(ResourceIdSchema),
  message: t.Optional(t.String({ description: 'The message that describes the message details.' })),
  occurredTime: t.ReadonlyOptional(ServerTimestampSchema),
  triggeredBy: t.ReadonlyOptional(
    t.UnionEnum(['rebilly', 'app', 'direct-api'], {
      description: 'Shows who or what triggered the Timeline message.',
      readOnly: true,
      default: undefined,
    }),
  ),
  type: t.ReadonlyOptional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Timeline message type.', readOnly: true, default: undefined },
    ),
  ),
})

export const TransactionUpdateSchema = t.Object(
  {
    amount: t.Optional(t.Number({ format: 'double', description: 'The transaction amount.' })),
    currency: t.Optional(CurrencyCodeSchema),
    result: t.UnionEnum(['abandoned', 'approved', 'canceled', 'declined'], {
      description: 'Transaction result.',
      default: undefined,
    }),
  },
  {
    description:
      'Update a Transaction manually to completed status with given result with optional currency and amount.',
  },
)

export const TrustPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { accessToken: t.String(), entityId: t.String() },
        { description: 'TrustPay credentials object.' },
      ),
    }),
  ],
  { description: 'TrustPay config.' },
)

export const TrustlySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          password: t.String({ description: 'Trustly password.' }),
          privateKey: t.String({ description: 'Trustly private key.' }),
          publicKey: t.String({ description: 'Trustly public key.' }),
          username: t.Optional(t.String({ description: 'Trustly username.' })),
        },
        { description: 'Trustly credentials object.' },
      ),
    }),
  ],
  { description: 'Trustly config.' },
)

export const TrustsPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { gatewayNo: t.String(), merchantNo: t.String(), signkey: t.String() },
        { description: 'TrustsPay credentials object.' },
      ),
    }),
  ],
  { description: 'TrustsPay config.' },
)

export const UPayCardSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        key: t.String({ description: 'merchant key.' }),
        receiver_account: t.String({ description: 'merchant receiver account.' }),
        secret: t.String({ description: 'merchant secret.' }),
      }),
      settings: t.Optional(
        t.Object(
          { tolerancePercentage: AmountAdjustmentToleranceSchema },
          { description: 'UpayCard settings object.' },
        ),
      ),
    }),
  ],
  { description: 'UPayCard Gateway config.' },
)

export const USAePaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        pin: t.String({ description: 'USAePay Gateway pin.' }),
        sourceKey: t.String({ description: 'USAePay Gateway source key.' }),
      }),
    }),
  ],
  { description: 'USAePay Gateway config.' },
)

export const VCreditosSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          publicKey: t.String({ description: 'VCreditos API public key.' }),
          secretKey: t.String({ description: 'VCreditos API secret key.' }),
        },
        { description: 'VCreditos credentials object.' },
      ),
    }),
  ],
  { description: 'VCreditos config.' },
)

export const VantivLitleSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        merchantId: t.String({ description: 'VantivLitle Gateway merchant ID.' }),
        password: t.String({ description: 'VantivLitle Gateway password.' }),
        username: t.String({ description: 'VantivLitle Gateway username.' }),
      }),
      threeDSecureServer: t.Optional(VantivLitle3dsServersSchema),
    }),
  ],
  { description: 'VantivLitle Gateway config.' },
)

export const Wallet88Schema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          password: t.String({ description: 'Wallet88 API password.' }),
          username: t.String({ description: 'Wallet88 API user.' }),
        },
        { description: 'Wallet88 credentials object.' },
      ),
    }),
  ],
  { description: 'Wallet88 config.' },
)

export const WalpaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        merchantName: t.String({ description: 'Walpay Gateway merchant name.' }),
        merchantPin: t.String({ description: 'Walpay Gateway merchant pin.' }),
      }),
      threeDSecureServer: t.Optional(Walpay3dsServersSchema),
    }),
  ],
  { description: 'Walpay Gateway config.' },
)

export const Wirecard3dsServersSchema = t.Object(
  { name: ThreeDSecureServerNameSchema },
  { description: 'Wirecard 3DS Servers.' },
)

export const WirecardSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        businessSignature: t.String({
          description: 'Wirecard Gateway merchant business case signature.',
        }),
        delay: t.Integer({ maximum: 9007199254740991, description: 'Wirecard Gateway delay.' }),
        merchantPassword: t.String({ description: 'Wirecard Gateway merchant password.' }),
        merchantUsername: t.String({ description: 'Wirecard Gateway merchant username.' }),
        sftpPrivateKey: t.Optional(t.String({ description: 'Wirecard sftp private key.' })),
        sftpUsername: t.Optional(t.String({ description: 'Wirecard sftp username.' })),
      }),
      threeDSecureServer: t.Optional(Wirecard3dsServersSchema),
    }),
  ],
  { description: 'Wirecard Gateway config.' },
)

export const Wirecard3dsServerSchema = Wirecard3dsServersSchema

export const WorldlineAtosFrankfurtSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          acquiringInstitutionIdentificationCode: t.String({
            description: 'Acquiring Institution Identification Code.',
          }),
          cardAcceptorIdCode: t.String({ description: 'Card Acceptor ID Code.' }),
        },
        { description: 'WorldlineAtosFrankfurt credentials.' },
      ),
      settings: t.Object(
        {
          cardAcceptorCountryCode: t.String({ description: 'Card Acceptor Country Code.' }),
          cardAcceptorLocation: t.String({ description: 'Card Acceptor Location.' }),
          cardAcceptorName: t.String({ description: 'Card Acceptor Name.' }),
        },
        { description: 'WorldlineAtosFrankfurt settings.' },
      ),
      threeDSecureServer: t.Optional(WorldlineAtosFrankfurt3dsServersSchema),
    }),
  ],
  { description: 'WorldlineAtosFrankfurt Gateway config.' },
)

export const WorldpaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        merchantCode: t.String({ description: 'Worldpay Gateway merchant code.' }),
        merchantPassword: t.String({ description: 'Worldpay Gateway merchant password.' }),
        payoutMerchantCode: t.Optional(
          t.String({ description: 'Optional alternate merchant code for payouts.' }),
        ),
        payoutMerchantPassword: t.Optional(
          t.String({ description: 'Optional alternate merchant password for payouts.' }),
        ),
      }),
      settings: t.Optional(
        t.Object({
          delay: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              description: 'Auto Capture delay (in hours).',
              default: 0,
            }),
          ),
          enableStoredCredentials: t.Optional(
            t.Boolean({ description: 'True to enable Stored Credentials.', default: false }),
          ),
          merchantInitiatedReason: t.Optional(
            t.UnionEnum(
              [
                'UNSCHEDULED',
                'RECURRING',
                'INSTALMENT',
                'REAUTH',
                'DELAYED',
                'INCREMENTAL',
                'RESUBMISSION',
                'NOSHOW',
              ],
              {
                description:
                  'The value of merchantInitiatedReason to send with merchant-initiated transactions.',
                default: 'UNSCHEDULED',
              },
            ),
          ),
        }),
      ),
      threeDSecureServer: t.Optional(Worldpay3dsServersSchema),
    }),
  ],
  { description: 'Worldpay Gateway config.' },
)

export const XPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { encryptionKey: t.String(), merchantId: t.String() },
        { description: 'XPay credentials object.' },
      ),
    }),
  ],
  { description: 'XPay config.' },
)

export const ZimplerSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiKey: t.String({ description: 'Zimpler API key.' }),
          merchantId: t.String({ description: 'Zimpler merchant id.' }),
        },
        { description: 'Zimpler credentials object.' },
      ),
    }),
  ],
  { description: 'Zimpler config.' },
)

export const ZotapaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        endpointId: t.String({ description: "Zotapay's endpoint ID." }),
        merchantId: t.String({ description: "Zotapay's merchant ID." }),
        merchantSecretKey: t.String({ description: "Zotapay's merchant secret key." }),
      }),
    }),
  ],
  { description: 'Zotapay Gateway config.' },
)

export const AutoSchema = CommonScheduleInstructionSchema

export const DLocalSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({ secretKey: t.String(), xLogin: t.String(), xTransKey: t.String() }),
      settings: t.Optional(
        t.Object(
          {
            createInstallmentPlan: t.Optional(
              t.Boolean({
                description: 'Create installment plan and use it for payment.',
                default: false,
              }),
            ),
          },
          { description: 'dLocal settings object.' },
        ),
      ),
    }),
  ],
  { description: 'dLocal config.' },
)

export const DateIntervalSchema = t.Intersect([
  CommonScheduleInstructionSchema,
  CustomEventScheduleInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
  t.Object({
    duration: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The number of the units.',
    }),
    unit: t.Union([TimeUnitSchema, TimePluralUnitSchema]),
  }),
])

export const DayOfMonthSchema = t.Intersect([
  CommonScheduleInstructionSchema,
  CustomEventScheduleInstructionSchema,
  ServicePeriodAnchorInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
  t.Object({
    day: t.Integer({
      minimum: 1,
      maximum: 31,
      description:
        'The day of the month when event will be scheduled.\nBe aware if the month has less days,\nthe last day of the month will be selected.\n',
    }),
    time: t.Optional(TimeIso8601ExtendedSchema),
  }),
])

export const DayOfWeekSchema = t.Intersect([
  CommonScheduleInstructionSchema,
  CustomEventScheduleInstructionSchema,
  ServicePeriodAnchorInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
  t.Object({
    day: DayOfWeekLongSchema,
    time: t.Optional(TimeIso8601ExtendedSchema),
    week: t.Optional(t.UnionEnum(['next', 'first-in-month', 'last-in-month'], { default: 'next' })),
  }),
])

export const Discount2Schema = t.Intersect([
  AmountAdjustmentSchema,
  t.Object({
    type: t.UnionEnum(['percent', 'fixed'], {
      description: 'The payment amount discount type.',
      default: undefined,
    }),
    value: t.Number({ format: 'float', description: 'The payment amount discount.' }),
  }),
])

export const DiscountsPerRedemptionSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      quantity: t.Integer({ maximum: 9007199254740991, description: 'Restriction quantity.' }),
    }),
  ],
  { description: 'discounts-per-redemption restrictions.' },
)

export const EMerchantPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiKey: t.Optional(t.String({ description: 'eMerchantPay Gateway api key.' })),
        clientId: t.Optional(t.String({ description: 'eMerchantPay Gateway client ID.' })),
        password: t.Optional(
          t.String({ description: 'eMerchantPay password for Genesis platform.' }),
        ),
        token: t.Optional(t.String({ description: 'eMerchantPay token for Genesis platform.' })),
        username: t.Optional(
          t.String({ description: 'eMerchantPay username for Genesis platform.' }),
        ),
      }),
      settings: t.Optional(
        t.Object(
          {
            platform: t.Optional(
              t.UnionEnum(['IPG', 'Genesis'], {
                description: 'eMerchantPay platform to process payment.',
                default: 'IPG',
              }),
            ),
          },
          { description: 'eMerchantPay settings object.' },
        ),
      ),
      threeDSecureServer: t.Optional(EMerchantPay3dsServersSchema),
    }),
  ],
  { description: 'eMerchantPay Gateway config.' },
)

export const EMerchantPay3dsServerSchema = EMerchantPay3dsServersSchema

export const EZeeWalletSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          apiPassword: t.String({ description: 'eZeeWallet API password.' }),
          apiUsername: t.String({ description: 'eZeeWallet API username.' }),
        },
        { description: 'eZeeWallet credentials object.' },
      ),
    }),
  ],
  { description: 'eZeeWallet config.' },
)

export const EcoPayzSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchantAccountNumber: t.String({ description: 'ecoPayz merchant account number.' }),
          merchantPassword: t.String({ description: 'ecoPayz merchant password.' }),
          paymentPageId: t.String({ description: 'ecoPayz payment page ID.' }),
        },
        { description: 'ecoPayz credentials object.' },
      ),
      settings: t.Optional(
        t.Object(
          {
            validCurrency: t.UnionEnum(['CAD', 'EUR', 'GBP', 'USD'], {
              description: 'Three letter currency code.',
              default: undefined,
            }),
          },
          { description: 'ecoPayz settings object.' },
        ),
      ),
    }),
  ],
  { description: 'ecoPayz config.' },
)

export const EzyEFTSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { merchantId: t.String(), merchantToken: t.String() },
        { description: 'ezyEFT credentials object.' },
      ),
    }),
  ],
  { description: 'ezyEFT config.' },
)

export const FixedSchema = t.Intersect(
  [
    DiscountSchema,
    t.Object({
      amount: t.Number({ format: 'double', exclusiveMinimum: 0, description: 'Discount amount.' }),
      currency: CurrencyCodeSchema,
    }),
  ],
  { description: 'Coupon fixed amount discount.' },
)

export const FixedFeeSchema = t.Intersect([
  PlanPriceFormulaSchema,
  t.Object({
    price: t.Number({
      format: 'double',
      example: 99.95,
      description:
        "For the very simple price when it's fixed and does not depend on the quantity chosen by customer.\n\nIf the price is 0, it's free.\n",
    }),
  }),
])

export const FlatRateSchema = t.Intersect([
  PlanPriceFormulaSchema,
  t.Object({
    maxQuantity: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: "If the value is `null`, it''s assumed to be infinite.",
      }),
    ),
    price: t.Number({
      format: 'double',
      example: 99.95,
      description:
        "Flat-rate pricing is represented in a simple price per unit.\nSome examples:\n\n- $30 per unit\n- $0.10 per transaction\n- $50 per period\n\nIf the price is 0, it's free.\n",
    }),
  }),
])

export const ICanPaySchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        authenticateId: t.String({ description: 'iCanPay Gateway authenticate ID.' }),
        authenticatePw: t.String({ description: 'iCanPay Gateway authenticate password.' }),
        publicKey: t.String({ description: 'iCanPay Gateway API public key.' }),
        secretKey: t.String({ description: 'iCanPay Gateway API secret key.' }),
      }),
      settings: t.Optional(
        t.Object({ use3DSEndpoint: t.Optional(t.Boolean({ description: 'Use 3DS endpoint.' })) }),
      ),
    }),
  ],
  { description: 'iCanPay Gateway config.' },
)

export const IChequeSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        apiSecurityToken: t.Optional(
          t.String({
            description: 'Hash of the password for the Alliance API (transaction reporting).',
          }),
        ),
        apiUserId: t.Optional(
          t.String({ description: 'Username for the Alliance API (transaction reporting).' }),
        ),
        clientId: t.String({ description: 'iCheque Gateway client ID.' }),
        secretWord: t.String({ description: 'iCheque Gateway secret word.' }),
      }),
    }),
  ],
  { description: 'iCheque Gateway config.' },
)

export const IDebitSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        {
          merchantId: t.String({ description: 'iDebit merchant account number.' }),
          password: t.String({ description: 'iDebit merchant account password.' }),
        },
        { description: 'iDebit credentials object.' },
      ),
    }),
  ],
  { description: 'iDebit config.' },
)

export const ImmediatelySchema = t.Intersect([
  CommonScheduleInstructionSchema,
  ServicePeriodAnchorInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
])

export const IntelligentSchema = t.Intersect([
  CommonScheduleInstructionSchema,
  CustomEventScheduleInstructionSchema,
  InvoiceRetryScheduleInstructionSchema,
  t.Object({
    duration: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The number of the units.',
    }),
    unit: t.Union([TimeUnitSchema, TimePluralUnitSchema]),
  }),
])

export const ListSchema = t.Intersect([
  TimelineTableSchema,
  t.Object({
    data: t.Optional(
      t.Array(t.String(), { description: 'Table data. Each array element represents a line.' }),
    ),
  }),
])

export const LoonieSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object(
        { merchantId: t.String(), merchantToken: t.String() },
        { description: 'loonie credentials object.' },
      ),
    }),
  ],
  { description: 'loonie config.' },
)

export const ManualSchema = t.Intersect(
  [
    InvoiceShippingSchema,
    t.Object({
      amount: t.Integer({
        maximum: 9007199254740991,
        description: "The invoice's shipping amount.",
      }),
    }),
  ],
  { description: 'Manually set shipping amount.' },
)

export const Manual2Schema = t.Intersect(
  [
    InvoiceTaxSchema,
    t.Object({
      items: t.Optional(
        t.Array(InvoiceTaxItemSchema, { description: 'Taxes applied to this invoice.' }),
      ),
    }),
  ],
  { description: 'Manually set tax items.' },
)

export const MinimumOrderAmountSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      amount: t.Integer({ maximum: 9007199254740991, description: 'Minimum order quantity.' }),
      currency: CurrencyCodeSchema,
    }),
  ],
  { description: 'minimum-order-amount restrictions.' },
)

export const OneColumnSchema = t.Intersect([
  TimelineTableSchema,
  t.Object({
    data: t.Optional(
      t.Array(
        t.Object(
          { attribute: t.Optional(t.String()), value: t.Optional(t.String()) },
          { example: { attribute: 'Who', value: 'John Doe' } },
        ),
        { description: 'Table data. Each array element represents a table row.' },
      ),
    ),
  }),
])

export const PaidByTimeSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      time: t.Date({
        description:
          "The time when the coupon's redemption is no longer valid and removed from unpaid invoices if applied. Note that this datetime cannot be changed.",
      }),
    }),
  ],
  { description: 'paid-by-time restrictions.' },
)

export const PartialSchema = t.Intersect([
  AmountAdjustmentSchema,
  t.Object({
    type: t.UnionEnum(['percent', 'fixed'], {
      description: 'The payment amount type.',
      default: undefined,
    }),
    value: t.Number({ format: 'float', description: 'The payment amount.' }),
  }),
])

export const PasswordSchema = t.Intersect([
  AuthenticationTokenSchema,
  t.Object({
    customerId: t.ReadonlyOptional(ResourceIdSchema),
    password: t.Optional(t.String({ description: "The token's password.", writeOnly: true })),
    username: t.Optional(t.String({ description: "The token's username." })),
  }),
  AuthenticationTokenMetadataSchema,
])

export const PasswordlessSchema = t.Intersect([
  AuthenticationTokenSchema,
  t.Object({ customerId: t.Optional(ResourceIdSchema) }),
  AuthenticationTokenMetadataSchema,
])

export const PercentSchema = t.Intersect(
  [
    DiscountSchema,
    t.Object({
      value: t.Number({
        format: 'double',
        maximum: 100,
        exclusiveMinimum: 0,
        description: 'Discount percent.',
      }),
    }),
  ],
  { description: 'Coupon percent discount.' },
)

export const RebillySchema = t.Intersect(
  [
    InvoiceShippingSchema,
    t.Object({
      amount: t.ReadonlyOptional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            "The invoice's shipping amount which is calculated from [Shipping Zones](#tag/Shipping-Zones).",
          readOnly: true,
        }),
      ),
    }),
  ],
  { description: 'Rebilly-based shipping which is calculated by shipping zones.' },
)

export const RebillyTaxjarSchema = t.Intersect(
  [
    InvoiceTaxSchema,
    t.Object({
      items: t.ReadonlyOptional(
        t.Array(InvoiceTaxItemSchema, {
          description:
            "Taxes applied to this invoice and calculated based on the related Product's `taxCategoryId`.\n",
          readOnly: true,
        }),
      ),
    }),
  ],
  { description: 'Taxjar-based taxes.' },
)

export const RedemptionCancelSchema = t.Intersect(
  [TimelineActionSchema, t.Object({ redemptionId: t.Optional(ResourceIdSchema) })],
  { description: 'Cancel Redemption.' },
)

export const RedemptionsPerCustomerSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      quantity: t.Integer({ maximum: 9007199254740991, description: 'Restriction value.' }),
    }),
  ],
  { description: 'Quantity per Customer restrictions.' },
)

export const ResendEmailSchema = t.Intersect(
  [TimelineActionSchema, t.Object({ messageId: t.Optional(ResourceIdSchema) })],
  { description: 'Resend Email action.' },
)

export const RestrictToInvoicesSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      invoiceIds: t.Array(t.String(), { description: 'Invoice IDs coupon can be applied to.' }),
    }),
  ],
  { description: 'restrict-to-invoices restrictions.' },
)

export const RestrictToPlansSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      planIds: t.Array(t.String(), { description: 'Plan IDs coupon can be applied to.' }),
    }),
  ],
  { description: 'restrict-to-plans restrictions.' },
)

export const RestrictToProductsSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      productIds: t.Array(t.String(), { description: 'Product IDs coupon can be applied to.' }),
    }),
  ],
  { description: 'restrict-to-products restrictions.' },
)

export const RestrictToSubscriptionsSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      subscriptionIds: t.Array(t.String(), { description: 'Order IDs coupon can be applied to.' }),
    }),
  ],
  { description: 'restrict-to-subscriptions restrictions.' },
)

export const RulesetRestoreSchema = t.Intersect(
  [
    TimelineActionSchema,
    t.Object({
      version: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Rulset version to restore.' }),
      ),
    }),
  ],
  { description: 'Restore ruleset version.' },
)

export const StairstepSchema = t.Intersect([
  PlanPriceFormulaSchema,
  t.Object({
    brackets: t.Array(
      t.Object({
        maxQuantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
          }),
        ),
        price: t.Optional(
          t.Number({
            format: 'double',
            example: 99.95,
            description: 'If the price is 0, it is free.',
          }),
        ),
      }),
      {
        minItems: 1,
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "stairstep" example:\n\nPrice total | Max quantity | Description\n------------|--------------|------------\n$5          | 1            | 1\n$13         | 5            | 2 to 5\n$30         | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $13. For 2 to 5 apples, the price is $13 in any case.\n',
      },
    ),
  }),
])

export const ThreeColumnsSchema = t.Intersect([
  TimelineTableSchema,
  t.Object({
    data: t.Optional(
      t.Array(
        t.Object(
          {
            attribute: t.Optional(t.String()),
            newValue: t.Optional(t.String()),
            previousValue: t.Optional(t.String()),
          },
          {
            example: {
              attribute: 'Descriptor',
              newValue: 'new-test.com',
              previousValue: 'test.com',
            },
          },
        ),
        { description: 'Table data. Each array element represents a table row.' },
      ),
    ),
  }),
])

export const TieredSchema = t.Intersect([
  PlanPriceFormulaSchema,
  t.Object({
    brackets: t.Array(
      t.Object({
        maxQuantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
          }),
        ),
        price: t.Optional(
          t.Number({
            format: 'double',
            example: 99.95,
            description: 'If the price is 0, it is free.',
          }),
        ),
      }),
      {
        minItems: 1,
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "tiered" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $9. $5 per apple for the first apple, then $4 per apple for the 2nd to 5th apple.\n',
      },
    ),
  }),
])

export const TotalRedemptionsSchema = t.Intersect(
  [
    CouponRestrictionSchema,
    RedemptionRestrictionSchema,
    t.Object({
      quantity: t.Integer({
        maximum: 9007199254740991,
        description: 'Total redemptions quantity.',
      }),
    }),
  ],
  { description: 'total-redemptions restrictions.' },
)

export const TwoColumnsSchema = t.Intersect([
  TimelineTableSchema,
  t.Object({
    data: t.Optional(
      t.Array(
        t.Object(
          { attribute: t.Optional(t.String()), value: t.Optional(t.String()) },
          { example: { attribute: 'Who', value: 'John Doe' } },
        ),
        { description: 'Table data. Each array element represents a table row.' },
      ),
    ),
  }),
])

export const VegaaHSchema = t.Intersect(
  [
    GatewayAccountSchema,
    t.Object({
      credentials: t.Object({
        password: t.String({ description: 'vegaaH Gateway password.' }),
        terminalId: t.String({ description: 'vegaaH Gateway terminal ID.' }),
      }),
    }),
  ],
  { description: 'vegaaH Gateway config.' },
)

export const VolumeSchema = t.Intersect([
  PlanPriceFormulaSchema,
  t.Object({
    brackets: t.Array(
      t.Object({
        maxQuantity: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              "If the value is `null`, it's assumed to be infinite.  It starts at the end of the previous bracket.\nIf there is no previous bracket, it starts at 1.\n",
          }),
        ),
        price: t.Optional(
          t.Number({
            format: 'double',
            example: 99.95,
            description: 'If the price is 0, it is free.',
          }),
        ),
      }),
      {
        minItems: 1,
        description:
          'The price brackets, along with the price formula,\nis used to calculate the amount to charge for the product on this plan on the invoice.\n\nThe "volume" example:\n\nPrice per apple | Max quantity | Description\n----------------|--------------|------------\n$5              | 1            | 1\n$4              | 5            | 2 to 5\n$3              | null         | 6 or more\n\nIf someone bought 1 apple, it would be $5.\n\nIf someone bought 2 apples, it would be $8. For 2 to 5 apples, the price is $4 per apple.\n',
      },
    ),
  }),
])
